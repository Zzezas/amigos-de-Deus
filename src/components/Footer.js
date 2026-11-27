export default function Footer() {
  return (
    <footer className="border-t border-white/20 px-6 py-8 text-center text-sm text-white/90">
      {/* ano fixo: new Date() é bloqueado no prerender pelo Cache Components */}
      <p>
        Todos os direitos reservados © 2026 Amigos de Deus · Paróquia São João
        Batista (São João da Paraúna – GO) e Paróquia Menino Jesus (Paraúna –
        GO)
      </p>
      <p className="mx-auto mt-2 max-w-[44rem] text-xs text-white/85">
        Obra autoral. Reprodução, cópia ou comercialização sem autorização
        expressa dos titulares dos direitos autorais não permitida.
      </p>
      <p className="mt-3 text-xs text-white/80">
        Feito por{" "}
        <a
          href="https://www.linkedin.com/in/jose-honorato/"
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
