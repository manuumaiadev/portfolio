import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'

const ROUTE_ORDER = ['/', '/projetos', '/orcamento']

export default function Layout() {
  const { pathname, hash } = useLocation()

  // Direção do slide: avança (direita) se a rota for depois no menu, volta (esquerda) caso contrário
  const dirRef = useRef('right')
  const prevPathRef = useRef(pathname)
  if (prevPathRef.current !== pathname) {
    const prevIdx = ROUTE_ORDER.indexOf(prevPathRef.current)
    const nextIdx = ROUTE_ORDER.indexOf(pathname)
    dirRef.current = nextIdx >= prevIdx ? 'right' : 'left'
    prevPathRef.current = pathname
  }

  // Scroll reveal global. Elementos que já nascem visíveis (ex: a primeira
  // seção da página) são revelados na hora — o IntersectionObserver nem
  // sempre dispara o primeiro callback a tempo pra eles (ex: enquanto a
  // aba está em segundo plano), e sem esse fallback eles ficavam com
  // opacity:0 pra sempre. Só quem começa fora da tela usa o observer.
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target) }
      }),
      { threshold: 0.15 }
    )
    els.forEach(el => {
      const rect = el.getBoundingClientRect()
      const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0
      if (alreadyVisible) {
        el.classList.add('revealed')
      } else {
        obs.observe(el)
      }
    })
    return () => obs.disconnect()
  }, [pathname])

  // Animação dos aparelhos (mockups blueprint em Services), em duas etapas
  // bem separadas, NENHUMA delas "esfregando" continuamente com o scroll —
  // as duas são disparadas uma vez só e tocam sozinhas, com duração fixa,
  // pra sempre dar tempo de ver o movimento acontecendo (a versão anterior,
  // presa a um cálculo contínuo em cima da posição do scroll, terminava de
  // abrir tão rápido/cedo que a pessoa só via o aparelho já aberto, nunca a
  // animação em si). Etapa 1 — o aparelho abre/gira/liga: quando a seção
  // fica ~50% visível na tela (a metade dela já entrou pela borda de
  // baixo), a classe .bp-wrap--open é adicionada UMA VEZ (devTriggered
  // evita repetir) e o style.css assume dali pra frente com uma transição
  // comum de ~1.6s (mais devagar de propósito, pra dar tempo de ver o
  // movimento de abrir de fato, não só o resultado final). Etapa 2 — as
  // caixinhas de conteúdo dentro da tela: depois que essa transição termina
  // (mesmo tempo, 1.6s, via setTimeout), disparamos a entrada de cada
  // .bp-piece, uma a uma, também por tempo
  // (não CSS animation/keyframes, pra não depender do relógio de animação
  // do navegador, que pode ficar pausado com a aba em segundo plano). Uma
  // vez aberto/entrado, fica assim pra sempre — as classes nunca são
  // removidas, então rolar de volta pra cima não desfaz nada.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-bp-reveal]'))
    if (!els.length) return

    const OPEN_DURATION_MS = 1600 // precisa bater com a duração da transição em style.css (.dev-lid etc.)
    const devTriggered = new WeakSet()
    const piecesTriggered = new WeakSet()

    const triggerPieces = (el) => {
      const pieces = Array.from(el.querySelectorAll('.bp-piece'))
      pieces.forEach((piece, i) => {
        setTimeout(() => piece.classList.add('bp-piece--in'), i * 110)
      })
    }

    const recalc = () => {
      const vh = window.innerHeight
      els.forEach(el => {
        if (devTriggered.has(el)) return // já disparado, nada mais a checar aqui
        const rect = el.getBoundingClientRect()
        const visibleFraction = rect.height > 0 ? (vh - rect.top) / rect.height : 0

        if (visibleFraction >= 0.5) {
          devTriggered.add(el)
          el.classList.add('bp-wrap--open')
          setTimeout(() => {
            if (!piecesTriggered.has(el)) {
              piecesTriggered.add(el)
              triggerPieces(el)
            }
          }, OPEN_DURATION_MS)
        }
      })
    }

    recalc()
    window.addEventListener('scroll', recalc, { passive: true })
    window.addEventListener('resize', recalc)
    return () => {
      window.removeEventListener('scroll', recalc)
      window.removeEventListener('resize', recalc)
    }
  }, [pathname])

  // Reading progress bar
  useEffect(() => {
    const bar = document.querySelector('.reading-progress')
    if (!bar) return
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      bar.style.width = (window.scrollY / h) * 100 + '%'
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cursor spotlight
  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty('--cx', e.clientX + 'px')
      document.documentElement.style.setProperty('--cy', e.clientY + 'px')
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  // Scroll to top on route change, or to the hash target when present
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return (
    <>
      <div className="reading-progress" />
      <Navbar />
      <div key={pathname} className={`page-transition page-transition--${dirRef.current}`}>
        <Outlet />
      </div>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
