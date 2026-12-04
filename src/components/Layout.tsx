import { useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { useThemeStore } from '../store/themeStore';

export function Layout() {
  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const favoritesCount = useFavoritesStore((s) => s.ids.length);
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggle);

  // Bootstrap перемикає тему через атрибут data-bs-theme
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  const linkClass = ({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active fw-bold' : ''}`;

  return (
    <>
      <nav className="navbar bg-body-tertiary border-bottom mb-4">
        <div className="container d-flex flex-wrap gap-2">
          <NavLink to="/" className="navbar-brand">
            Mini Shop
          </NavLink>
          <div className="nav">
            <NavLink to="/" end className={linkClass}>
              Каталог
            </NavLink>
            <NavLink to="/favorites" className={linkClass}>
              Обране ({favoritesCount})
            </NavLink>
            <NavLink to="/cart" className={linkClass}>
              Кошик ({cartCount})
            </NavLink>
            <NavLink to="/add-product" className={linkClass}>
              Додати товар
            </NavLink>
          </div>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
          </button>
        </div>
      </nav>
      <main className="container pb-5">
        <Outlet />
      </main>
    </>
  );
}
