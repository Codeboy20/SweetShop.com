import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';

export default function Layout({ currentPath, onNavigate, children }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--color-cream)] text-[var(--color-ink)]">
      <Navbar currentPath={currentPath} onNavigate={onNavigate} />
      <main className="pt-20">{children}</main>
      <FloatingWhatsApp />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
