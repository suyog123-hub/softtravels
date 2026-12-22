import { Link } from 'react-router-dom'

export default function PageTitle({ title, crumbs = [] }) {
  return (
    <div
      className="page-title dark-background"
      style={{ backgroundImage: 'url(/assets/img/travel/showcase-8.webp)' }}
    >
      <div className="container position-relative">
        <h1>{title}</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            {crumbs.map((crumb, i) => (
              <li key={crumb} className={i === crumbs.length - 1 ? 'current' : undefined}>
                {i === crumbs.length - 1 || !crumb.to ? crumb.label ?? crumb : <Link to={crumb.to}>{crumb.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
