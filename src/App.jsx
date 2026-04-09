import { useEffect, useState } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import SpecialOrdersPage from './pages/SpecialOrdersPage';
import OffersPage from './pages/OffersPage';
import ContactPage from './pages/ContactPage';

const routes = {
  '/': { title: 'Mithaas Mahal | Home', page: HomePage },
  '/about': { title: 'Mithaas Mahal | About', page: AboutPage },
  '/menu': { title: 'Mithaas Mahal | Sweets', page: MenuPage },
  '/special-orders': { title: 'Mithaas Mahal | Special Orders', page: SpecialOrdersPage },
  '/offers': { title: 'Mithaas Mahal | Festive Offers', page: OffersPage },
  '/contact': { title: 'Mithaas Mahal | Contact', page: ContactPage },
};

const getCurrentPath = () => {
  const trimmed = window.location.pathname.replace(/\/+$/, '');
  return trimmed || '/';
};

export default function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath());

  useEffect(() => {
    const onPopState = () => setCurrentPath(getCurrentPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const activeRoute = routes[currentPath] || routes['/'];
    document.title = activeRoute.title;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  const navigate = (path) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  const ActivePage = (routes[currentPath] || routes['/']).page;

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      <ActivePage onNavigate={navigate} />
    </Layout>
  );
}
