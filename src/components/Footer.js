export default function Footer() {
  return (
    <footer className="bg-white py-8 text-center text-sm text-teal-dark/70">
      {/* static year: new Date() is blocked during prerender by Cache Components */}
      <p>© 2026 Amigos de Deus — Álbum de Figurinhas.</p>
    </footer>
  );
}
