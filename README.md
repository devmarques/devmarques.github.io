# Portfólio — Willian Marques

Site de portfólio em **Next.js + React**, otimizado para publicação gratuita no **GitHub Pages**.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Conteúdo

Edite os dados em `src/data/profile.ts` (contato, skills, experiência, projetos e links do GitHub).

## Build estático (GitHub Pages)

```bash
npm run build
```

A pasta `out/` é o site pronto para hospedar.

### Opção A — repositório `seuusuario.github.io`

1. Crie o repositório com esse nome exato.
2. Envie o código (ou só o conteúdo de `out/` na branch `main`).
3. Em **Settings → Pages**, publique a branch/`out` conforme a configuração escolhida.

### Opção B — repositório de projeto (ex.: `portfolio-willian`)

1. Em `next.config.mjs`, descomente `basePath` e `assetPrefix` com o nome do repo.
2. Faça o build de novo.
3. Publique a pasta `out/` via GitHub Pages (branch `gh-pages` ou Action).

### Action sugerida (deploy automático)

Crie `.github/workflows/deploy.yml` apontando para `out/` após `npm run build`, ou use a action oficial do Next/GitHub Pages.

## Contato

- Email: developer.marques@gmail.com
- LinkedIn: [willianmarques19](https://www.linkedin.com/in/willianmarques19)
