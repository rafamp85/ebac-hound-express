import { Link } from "react-router-dom";

const MENU_ITEMS = [
  {
    label: 'Inicio',
    path: '/',
  },
  {
    label: 'Registro de Guías',
    path: '/registration-guides',
  },
  {
    label: 'Estado General',
    path: '/general-state',
  },
  {
    label: 'Lista de Guías',
    path: '/lists-guides',
  },
  {
    label: 'Buscar Guías',
    path: '/search-guides',
  },
  {
    label: 'Historial de Guías',
    path: '/historic-guides',
  },
]

const Header = () => {
  return (
    <header className="header">
      <img
        src="/img/logo-Hound_Express-bg-white.png"
        alt="Hound Express"
        className="header__img"
      />
      <h1 className="header__title">Tu logística en otro nível</h1>
      <nav className="header__nav" aria-label="Principal">
        <ul className="header__menu">
          {MENU_ITEMS.map((item) => (
            <li key={item.label} className="header__menu__item">
              <Link to={item.path} className="header__menu__item__link">{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
