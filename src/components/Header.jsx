import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="header-logo">My Tasks</div>

      <nav className="header-menu">
        <Link to="/">Главная</Link>
        <Link to="/about">О проекте</Link>
      </nav>
    </header>
  );
}

export default Header;
