import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LangProvider } from './i18n/LangContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Projetos from './pages/Projetos'
import Orcamento from './pages/Orcamento'

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projetos" element={<Projetos />} />
            <Route path="orcamento" element={<Orcamento />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LangProvider>
  )
}
