<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project

Site institucional simples para divulgação e venda do álbum de figurinhas
"Amigos de Deus", da Paróquia São João Batista (São João da Paraúna).
Conteúdo do site em português do Brasil (pt-BR).

## Stack e dependências

- **Next.js** (App Router) — framework principal.
- **React** — biblioteca de UI.
- **JavaScript puro** — este projeto usa JavaScript, não TypeScript. Não
  adicione `tsconfig.json`, arquivos `.ts`/`.tsx` nem dependências de
  TypeScript.
- **Tailwind CSS (v4, CSS-first)** — estilização utilitária. Tokens de tema
  (cores, fontes) são definidos em `src/app/globals.css` dentro do bloco
  `@theme inline`. Prefira adicionar/usar esses tokens (ex.: `teal-dark`,
  `teal`, `teal-light`, `coral`, `cream`) em vez de cores hexadecimais soltas
  no meio do JSX.
- **ESLint** (`eslint-config-next`) — lint do projeto.
- **npm** — gerenciador de pacotes (há `package-lock.json` versionado; não
  misture com yarn/pnpm/bun).

## Comandos

```bash
npm install     # instalar dependências
npm run dev     # ambiente de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build de produção
npm run lint    # lint
```

## Estrutura e convenções

- `src/app/` — rotas do App Router (`page.js`, `layout.js`, `globals.css`).
- `src/components/` — componentes de UI reutilizáveis, um por arquivo,
  exportação default, nome do arquivo em PascalCase.
- Use o alias `@/` (configurado em `jsconfig.json`) para importar a partir de
  `src/` (ex.: `@/components/Hero`).
- Use sempre `next/image` para imagens estáticas do site (otimização
  automática), nunca `<img>`.
- Mantenha o site simples: este é um projeto institucional de baixa
  complexidade. Evite introduzir abstrações, bibliotecas de estado, CMS ou
  infraestrutura que não sejam estritamente necessárias para o conteúdo
  atual.

## Assets e imagens

- `/Images` (na raiz do projeto, com "I" maiúsculo) guarda os arquivos de
  origem enviados pela equipe da paróquia (PDFs do álbum, fotos originais,
  vídeos brutos etc.). Essa pasta é ignorada pelo git (ver `.gitignore`)
  porque contém arquivos grandes demais para um repositório (alguns PDFs
  ultrapassam o limite de 100MB por arquivo do GitHub). Nunca tente
  versionar ou remover o ignore dessa pasta.
- `public/images/` e `public/videos/` guardam apenas cópias otimizadas e
  prontas para a web dos assets que o site realmente usa. Ao precisar de um
  novo asset, copie o arquivo de origem de `/Images` para a pasta `public`
  correspondente com um nome descritivo em vez de referenciar `/Images`
  diretamente no código.
- Prefira formatos e tamanhos de arquivo leves para qualquer novo asset
  adicionado a `public/`.

## Conteúdo e textos

- Todo o texto voltado ao usuário fica em português do Brasil.
- Informações específicas do negócio que ainda não estão definidas (preço,
  contato, endereço, forma de pagamento etc.) devem ficar como placeholder
  claramente identificável entre colchetes (ex.: `[nome da paróquia]`,
  `[WhatsApp de contato]`) em vez de inventadas. Ao receber a informação
  real, substitua o placeholder — não deixe texto inventado como se fosse
  definitivo.

## Git

- Repositório remoto: https://github.com/Zzezas/amigos-de-Deus
- Branch principal: `main`.
