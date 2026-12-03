// Mockup do aparelho — um aparelho "de verdade" (base sólida, tela e
// moldura preenchidas, não mais só contorno pontilhado), com sua própria
// animação de abertura presa ao scroll (notebook abre a tela, celular gira,
// monitor liga — ver a var. CSS --dev-progress, escrita a cada scroll pelo
// useEffect de Layout.jsx). Sem legenda nenhuma ao redor do aparelho — a
// legenda "oficial" de cada ponto já mora nos cards de texto do lado da
// tela, então o viewBox de cada aparelho foi cortado bem rente ao desenho
// (sem a margem que antes sobrava pras legendas), deixando o aparelho bem
// maior dentro do mesmo espaço. Só quando o aparelho termina de abrir é que
// as "caixas" de conteúdo dentro da tela entram uma a uma (.bp-piece) — só
// que essa entrada não depende mais de continuar rolando: é uma animação
// rápida por tempo, disparada uma única vez (ver .bp-wrap--pieces-active
// em Layout.jsx).

// Uma "caixa" de conteúdo que desliza e entra em sequência (skeleton animado).
// from: 'left' | 'right' | 'top' | 'bottom' — de onde a caixa "vem do além".
function Piece({ tag = 'rect', accent, i, from = 'left', ...props }) {
  const Tag = tag
  return <Tag className={`bp-piece bp-piece--from-${from}${accent ? ' bp-piece--accent' : ''}`} style={{ '--i': i }} {...props} />
}

// Recorta tudo no formato exato da tela: nem no meio da animação de entrada
// (quando as caixas vêm deslizando de longe) alguma aparece fora do aparelho.
function ScreenClip({ id, children, ...screen }) {
  return (
    <>
      <clipPath id={id}><rect {...screen} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  )
}

function Laptop() {
  return (
    <svg className="bp-mockup" viewBox="75 35 290 172" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* base (teclado) — parada, sempre visível */}
      <path className="dev-base" d="M90 182 L350 182 L336 192 L104 192 Z" />
      <rect className="dev-base-highlight" x="98" y="180" width="244" height="2.5" rx="1.2" />

      {/* tela — "abre" crescendo a partir da dobradiça (base), depois os
          apontamentos entram um a um lá dentro */}
      <g className="dev-lid">
        <rect className="dev-bezel" x="120" y="50" width="200" height="130" rx="10" />
        <rect className="dev-screen" x="128" y="58" width="184" height="114" rx="6" />

        {/* Site = página aberta no navegador: barra com endereço, menu, banner
            (título, texto, botão e foto) e três cards. Área útil da página:
            x 136–304, y 75–166. */}
        <ScreenClip id="bp-clip-laptop" x="128" y="58" width="184" height="114" rx="6">
          {/* barra do navegador */}
          <Piece i={0} from="top" tag="g">
            <rect className="bp-fill bp-fill--soft" x="128" y="58" width="184" height="12" />
            <circle className="bp-fill" cx="136" cy="64" r="1.7" />
            <circle className="bp-fill" cx="141.5" cy="64" r="1.7" />
            <circle className="bp-fill" cx="147" cy="64" r="1.7" />
            <rect className="bp-fill bp-fill--soft" x="156" y="60.5" width="128" height="7" rx="3.5" />
            <circle className="bp-fill bp-fill--green" cx="161" cy="64" r="1.3" />
            <rect className="bp-fill" x="165" y="63" width="38" height="2" rx="1" />
          </Piece>

          {/* menu: logo, links e botão */}
          <Piece i={1} from="left" tag="g">
            <circle className="bp-fill bp-fill--accent" cx="139.5" cy="79" r="3.5" />
            <rect className="bp-fill" x="146" y="77.5" width="18" height="3" rx="1.5" />
          </Piece>
          <Piece i={2} from="right" tag="g">
            <rect className="bp-fill" x="218" y="78" width="12" height="2" rx="1" />
            <rect className="bp-fill" x="236" y="78" width="12" height="2" rx="1" />
            <rect className="bp-fill" x="254" y="78" width="12" height="2" rx="1" />
            <rect className="bp-line" x="275" y="75" width="29" height="8" rx="4" />
          </Piece>

          {/* banner: título, texto e botão de um lado, foto do outro */}
          <Piece i={3} from="left" tag="g">
            <rect className="bp-fill" x="136" y="91" width="72" height="6" rx="2" />
            <rect className="bp-fill" x="136" y="100" width="52" height="6" rx="2" />
          </Piece>
          <Piece i={4} from="left" tag="g">
            <rect className="bp-fill bp-fill--soft" x="136" y="110.5" width="66" height="2.2" rx="1.1" />
            <rect className="bp-fill bp-fill--soft" x="136" y="115" width="56" height="2.2" rx="1.1" />
          </Piece>
          <Piece i={5} from="left" tag="g">
            <rect className="bp-fill bp-fill--accent" x="136" y="121" width="36" height="9" rx="4.5" />
            <rect className="bp-fill" x="145" y="124.5" width="18" height="2" rx="1" />
          </Piece>
          <Piece i={6} from="right" tag="g">
            <rect x="222" y="89" width="82" height="41" rx="4" />
            <circle className="bp-line" cx="238" cy="100" r="4" />
            <path className="bp-line" d="M228 125 L247 106 L259 118 L272 102 L297 125 Z" strokeLinejoin="round" />
          </Piece>

          {/* cards com foto, título e texto */}
          {[136, 194, 252].map((x, n) => (
            <Piece key={x} i={7 + n} from={['left', 'top', 'right'][n]} tag="g">
              <rect x={x} y="137" width="52" height="29" rx="3" />
              <rect className="bp-fill bp-fill--soft" x={x + 4} y="141" width="44" height="12" rx="2" />
              <rect className="bp-fill" x={x + 4} y="156" width="26" height="2.4" rx="1.2" />
              <rect className="bp-fill bp-fill--soft" x={x + 4} y="160.5" width="38" height="2" rx="1" />
            </Piece>
          ))}

          {/* barra de rolagem */}
          <Piece i={10} from="right" tag="g">
            <rect className="bp-fill bp-fill--soft" x="308" y="73" width="1.8" height="30" rx=".9" />
          </Piece>
        </ScreenClip>
      </g>
    </svg>
  )
}

function Phone() {
  return (
    <svg className="bp-mockup" viewBox="90 45 180 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* corpo inteiro do aparelho gira/estala pra frente ao ligar. viewBox
          cortado 10 a mais em cima (era y=35, agora y=45) — a margem
          "invisível" entre o topo do SVG e a moldura era bem maior aqui do
          que no notebook/monitor (25 unidades vs ~15), o que empurrava o
          celular visualmente mais longe da pílula acima dele mesmo com o
          mesmo espaçamento em CSS. Agora ~15 unidades também, igual aos
          outros dois. */}
      <g className="dev-phone-body">
        <rect className="dev-bezel" x="130" y="60" width="100" height="220" rx="18" />
        <rect className="dev-chrome" x="165" y="64" width="30" height="6" rx="3" />
        {/* Tela centralizada de verdade dentro da moldura — antes a margem de
            baixo (4px) era bem mais fina que a de cima (20px), dando a
            impressão de a tela estar "escorregada" pra baixo dentro do
            aparelho. Agora ~14px em cima (já contando o notch) e ~10px
            embaixo, bem mais equilibrado. */}
        <rect className="dev-screen" x="136" y="74" width="88" height="196" rx="10" />

        {/* App = tela inicial de um aplicativo: barra de status, saudação com
            perfil, busca, banner, atalhos, produtos e menu inferior.
            Área útil: x 143–217, y 78–270. */}
        <ScreenClip id="bp-clip-phone" x="136" y="74" width="88" height="196" rx="10">
          {/* barra de status: hora, sinal e bateria */}
          <Piece i={0} from="top" tag="g">
            <rect className="bp-fill" x="144" y="79" width="12" height="2.6" rx="1.3" />
            <circle className="bp-fill" cx="200" cy="80.3" r="1.2" />
            <circle className="bp-fill" cx="204" cy="80.3" r="1.2" />
            <rect className="bp-fill" x="207.5" y="78.6" width="8.5" height="3.4" rx="1" />
          </Piece>

          {/* saudação e perfil com aviso */}
          <Piece i={1} from="left" tag="g">
            <rect className="bp-fill bp-fill--soft" x="143" y="88" width="22" height="2.2" rx="1.1" />
            <rect className="bp-fill" x="143" y="92.5" width="38" height="4.5" rx="2" />
          </Piece>
          <Piece i={2} from="right" tag="g">
            <circle className="bp-line" cx="211" cy="92.5" r="5.5" />
            <circle className="bp-fill" cx="211" cy="91" r="1.8" />
            <path className="bp-fill" d="M207.6 95.8 a3.4 3 0 0 1 6.8 0 Z" />
            <circle className="bp-fill bp-fill--green" cx="215.3" cy="88.6" r="1.7" />
          </Piece>

          {/* busca */}
          <Piece i={3} from="left" tag="g">
            <rect className="bp-fill bp-fill--soft" x="143" y="102" width="74" height="11" rx="5.5" />
            <circle className="bp-line" cx="149.5" cy="107" r="2" />
            <path className="bp-line" d="M151 108.5 L152.8 110.3" />
            <rect className="bp-fill" x="156" y="106.4" width="28" height="2.2" rx="1.1" />
          </Piece>

          {/* banner */}
          <Piece i={4} from="right" tag="g">
            <rect className="bp-fill bp-fill--accent" x="143" y="118" width="74" height="38" rx="5" />
            <circle className="bp-fill bp-fill--soft" cx="203" cy="137" r="14" />
            <circle className="bp-fill bp-fill--soft" cx="203" cy="137" r="8" />
            <rect className="bp-fill bp-fill--solid" x="149" y="125" width="30" height="4" rx="1.5" />
            <rect className="bp-fill" x="149" y="132.5" width="24" height="2.2" rx="1.1" />
            <rect className="bp-fill bp-fill--solid" x="149" y="141" width="21" height="8" rx="4" />
          </Piece>

          {/* atalhos */}
          <Piece i={5} from="left" tag="g">
            {[143, 163, 183, 203].map(x => (
              <g key={x}>
                <rect className="bp-fill bp-fill--soft" x={x} y="161" width="14" height="14" rx="4" />
                <rect className="bp-fill" x={x + 2} y="178" width="10" height="1.8" rx=".9" />
              </g>
            ))}
            <circle className="bp-line" cx="150" cy="168" r="2.8" />
            <rect className="bp-line" x="167.2" y="165.2" width="5.6" height="5.6" rx="1.2" />
            <path className="bp-line" d="M190 165 L193 170.6 L187 170.6 Z" strokeLinejoin="round" />
            <path className="bp-line" d="M210 165 V171 M207 168 H213" strokeLinecap="round" />
          </Piece>

          {/* produtos */}
          <Piece i={6} from="left" tag="g">
            <rect className="bp-fill" x="143" y="185" width="28" height="3" rx="1.5" />
            <rect className="bp-fill bp-fill--accent" x="205" y="185.5" width="12" height="2" rx="1" />
          </Piece>
          {[143, 182].map((x, n) => (
            <Piece key={x} i={7 + n} from={n ? 'right' : 'left'} tag="g">
              <rect x={x} y="192" width="35" height="43" rx="4" />
              <rect className="bp-fill bp-fill--soft" x={x + 3} y="195" width="29" height="19" rx="2.5" />
              <rect className="bp-fill" x={x + 3} y="217.5" width="20" height="2.4" rx="1.2" />
              <rect className="bp-fill bp-fill--soft" x={x + 3} y="222" width="15" height="2" rx="1" />
              <rect className="bp-fill bp-fill--green" x={x + 3} y="228" width="12" height="3" rx="1.5" />
              <circle className="bp-fill bp-fill--accent" cx={x + 29} cy="229.2" r="3.2" />
            </Piece>
          ))}

          {/* menu inferior: início (ativo), busca, favoritos e perfil */}
          <Piece i={9} from="bottom" tag="g">
            <rect className="bp-fill bp-fill--soft" x="136" y="241" width="88" height="29" />
            <path className="bp-fill bp-fill--accent" d="M144.5 250.5 L149 246.5 L153.5 250.5 V255 H144.5 Z" />
            <rect className="bp-fill bp-fill--accent" x="145" y="258" width="8" height="1.6" rx=".8" />
            <circle className="bp-line" cx="169" cy="250" r="3" />
            <path className="bp-line" d="M171.2 252.2 L173.4 254.4" strokeLinecap="round" />
            <path className="bp-line" d="M190.5 254.5 C184 250 186.5 245.5 190.5 248.5 C194.5 245.5 197 250 190.5 254.5 Z" />
            <circle className="bp-line" cx="211" cy="248.5" r="2" />
            <path className="bp-line" d="M207.2 254.8 a3.8 3.4 0 0 1 7.6 0" strokeLinecap="round" />
            <rect className="bp-fill" x="167" y="264.5" width="26" height="1.8" rx=".9" />
          </Piece>
        </ScreenClip>
      </g>
    </svg>
  )
}

function Monitor() {
  return (
    <svg className="bp-mockup" viewBox="105 25 230 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* pé e moldura — parados, sempre visíveis. Pé bem mais curto e colado
          na tela (antes tinha 24+10=34 de altura total, agora 12+8=20) —
          estava grande e distante demais da moldura. */}
      <rect className="dev-chrome" x="210" y="170" width="20" height="12" />
      <rect className="dev-chrome" x="175" y="182" width="90" height="8" rx="4" />
      <rect className="dev-bezel" x="120" y="40" width="200" height="130" rx="8" />

      {/* tela "liga" — estica na vertical e acende, depois os apontamentos entram */}
      <g className="dev-monitor-screen">
        <rect className="dev-screen" x="128" y="48" width="184" height="114" rx="4" />

        {/* Sistema = painel administrativo: menu lateral, topo com busca e
            perfil, indicadores, gráfico, rosca e tabela.
            Área útil (fora o menu): x 170–305, y 54–157. */}
        <ScreenClip id="bp-clip-monitor" x="128" y="48" width="184" height="114" rx="4">
          {/* menu lateral, com o primeiro item ativo */}
          <Piece i={0} from="left" tag="g">
            <rect className="bp-fill bp-fill--soft" x="128" y="48" width="35" height="114" />
            <circle className="bp-fill bp-fill--accent" cx="135.5" cy="57" r="3.2" />
            <rect className="bp-fill" x="141.5" y="55.7" width="15" height="2.6" rx="1.3" />
          </Piece>
          <Piece i={1} from="left" tag="g">
            <rect className="bp-fill bp-fill--accent" x="131" y="66" width="29" height="9" rx="2.5" />
            {[70.5, 81.5, 92.5, 103.5, 114.5].map((y, n) => (
              <g key={y}>
                <rect className={`bp-fill${n ? '' : ' bp-fill--solid'}`} x="134" y={y - 2} width="4" height="4" rx="1" />
                <rect className={`bp-fill${n ? '' : ' bp-fill--solid'}`} x="141" y={y - 1} width={[14, 12, 15, 10, 13][n]} height="2" rx="1" />
              </g>
            ))}
            <circle className="bp-fill" cx="136" cy="153" r="3" />
            <rect className="bp-fill bp-fill--soft" x="141.5" y="152" width="14" height="2" rx="1" />
          </Piece>

          {/* topo: título, busca, aviso e perfil */}
          <Piece i={2} from="top" tag="g">
            <rect className="bp-fill" x="170" y="56" width="36" height="4.5" rx="2" />
          </Piece>
          <Piece i={3} from="right" tag="g">
            <rect className="bp-fill bp-fill--soft" x="226" y="54" width="54" height="8.5" rx="4.2" />
            <circle className="bp-line" cx="231.5" cy="58" r="1.6" />
            <rect className="bp-fill" x="236" y="57.3" width="22" height="2" rx="1" />
            <circle className="bp-fill" cx="288" cy="58.2" r="2.4" />
            <circle className="bp-fill bp-fill--green" cx="290" cy="56.2" r="1.2" />
            <circle className="bp-line" cx="300.5" cy="58.2" r="4" />
            <circle className="bp-fill" cx="300.5" cy="58.2" r="2" />
          </Piece>

          {/* indicadores: rótulo, número e tendência */}
          {[170, 216.5, 263].map((x, n) => (
            <Piece key={x} i={4 + n} from={['left', 'top', 'right'][n]} tag="g">
              <rect x={x} y="68" width="42" height="23" rx="3" />
              <rect className="bp-fill bp-fill--soft" x={x + 4} y="72" width="18" height="2" rx="1" />
              <rect className="bp-fill" x={x + 4} y="77" width={[16, 20, 13][n]} height="5" rx="1.5" />
              <rect className={`bp-fill ${n === 1 ? 'bp-fill--accent' : 'bp-fill--green'}`} x={x + 4} y="85.5" width="10" height="2" rx="1" />
              <path
                className={`bp-line ${n === 1 ? 'bp-line--accent' : 'bp-line--green'}`}
                d={`M${x + 25} 85 l4 ${[-3, -2, -4][n]} l4 2 l5 ${[-7, -5, -6][n]}`}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Piece>
          ))}

          {/* gráfico de barras */}
          <Piece i={7} from="left" tag="g">
            <rect x="170" y="96" width="88.5" height="34" rx="3" />
            <path className="bp-line bp-line--faint" d="M175 103 H253.5 M175 110 H253.5 M175 117 H253.5" />
            <path className="bp-line" d="M175 125.5 H253.5" />
          </Piece>
          <Piece i={8} from="bottom" tag="g">
            {[9, 14, 11, 17, 13, 22, 16, 19].map((h, n) => (
              <rect
                key={n}
                className={`bp-fill${n === 5 ? ' bp-fill--accent' : ''}`}
                x={178.5 + n * 9.3}
                y={125 - h}
                width="6"
                height={h}
                rx="1"
              />
            ))}
          </Piece>

          {/* rosca com legenda */}
          <Piece i={9} from="right" tag="g">
            <rect x="263" y="96" width="42" height="34" rx="3" />
            <circle className="bp-line bp-ring" cx="277" cy="113" r="8" />
            <path className="bp-line bp-line--accent bp-ring" d="M277 105 A8 8 0 0 1 281 119.9" />
            <path className="bp-line bp-line--green bp-ring" d="M281 119.9 A8 8 0 0 1 270.1 117" />
            <circle className="bp-fill bp-fill--accent" cx="291" cy="106" r="1.3" />
            <rect className="bp-fill" x="294" y="105.1" width="7.5" height="1.8" rx=".9" />
            <circle className="bp-fill bp-fill--green" cx="291" cy="113" r="1.3" />
            <rect className="bp-fill" x="294" y="112.1" width="7.5" height="1.8" rx=".9" />
            <circle className="bp-fill" cx="291" cy="120" r="1.3" />
            <rect className="bp-fill" x="294" y="119.1" width="7.5" height="1.8" rx=".9" />
          </Piece>

          {/* tabela: cabeçalho e linhas com status */}
          <Piece i={10} from="bottom" tag="g">
            <rect className="bp-fill bp-fill--soft" x="170" y="135" width="135" height="6.5" rx="2" />
            {[174, 214, 250, 284].map((x, n) => (
              <rect key={x} className="bp-fill" x={x} y="137.4" width={[18, 14, 16, 12][n]} height="1.8" rx=".9" />
            ))}
          </Piece>
          {[145.5, 153.5].map((y, n) => (
            <Piece key={y} i={11 + n} from="bottom" tag="g">
              <circle className="bp-fill" cx="175.5" cy={y} r="1.7" />
              <rect className="bp-fill bp-fill--soft" x="180" y={y - 1} width={n ? 18 : 22} height="2" rx="1" />
              <rect className="bp-fill bp-fill--soft" x="214" y={y - 1} width={n ? 20 : 16} height="2" rx="1" />
              <rect className="bp-fill bp-fill--soft" x="250" y={y - 1} width={n ? 14 : 19} height="2" rx="1" />
              <rect className={`bp-fill ${n ? 'bp-fill--accent' : 'bp-fill--green'}`} x="284" y={y - 2} width="15" height="4" rx="2" />
              {n === 0 && <path className="bp-line bp-line--faint" d="M170 149.5 H305" />}
            </Piece>
          ))}
        </ScreenClip>
      </g>
    </svg>
  )
}

export default function BlueprintMockup({ device }) {
  return (
    <div className={`bp-wrap bp-wrap--${device}`} data-bp-reveal aria-hidden="true">
      {device === 'laptop' && <Laptop />}
      {device === 'phone' && <Phone />}
      {device === 'monitor' && <Monitor />}
    </div>
  )
}
