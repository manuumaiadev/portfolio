import { Link } from 'react-router-dom'

export default function WhyInvest({ data, hideCta, typeKey }) {
  return (
    <div className="why-invest">
      <span className="why-invest-tag">{data.tag}</span>
      <div className="why-invest-boxes">
        <div className="why-invest-box negative">
          <h5><i className="fa-solid fa-xmark" /> {data.negativeTitle}</h5>
          <ul>{data.negativeItems.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="why-invest-box positive">
          <h5><i className="fa-solid fa-check" /> {data.positiveTitle}</h5>
          <ul>{data.positiveItems.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      {!hideCta && (
        <div className="importance-cta why-invest-actions">
          <Link to={`/orcamento?tipo=${typeKey}`} className="importance-button">{data.cta}</Link>
        </div>
      )}
    </div>
  )
}
