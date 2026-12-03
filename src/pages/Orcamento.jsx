import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProjectTypeSelect, { typeKeys } from '../components/ProjectTypeSelect'
import ComoFunciona from '../components/ComoFunciona'
import ContactSection from '../components/ContactSection'
import Faq from '../components/Faq'


export default function Orcamento() {
  const [searchParams] = useSearchParams()
  const requestedType = searchParams.get('tipo')
  const [type, setType] = useState(
    typeKeys.includes(requestedType) ? requestedType : 'sites'
  )

  return (
    <>
      <ProjectTypeSelect type={type} onChange={setType} />
      <div className="hire-columns">
        <ComoFunciona type={type} />
        <ContactSection type={type} />
      </div>
      <Faq type={type} />
    </>
  )
}
