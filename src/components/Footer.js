export default function Footer() {
  return (
    <footer className="border-t border-petroleo/10 px-6 py-8 text-center text-sm text-texto">
      {/* ano fixo: new Date() é bloqueado no prerender pelo Cache Components */}
      <p>
        © 2026 Amigos de Deus · Paróquia São João Batista (São João da Paraúna –
        GO) e Paróquia Menino Jesus (Paraúna – GO)
      </p>
      <p className="mt-2 text-xs text-texto/80">
        Feito por{" "}
        <a
          href="https://github.com/Zzezas"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-dourado underline-offset-2 hover:text-manto"
        >
          José Nelson
        </a>
      </p>
    </footer>
  );
}
