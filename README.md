# Blog da Karen

Blog pessoal em formato de currículo online, feito com Next.js (App Router). Cada artigo tem a sua própria página, com título e descrição de SEO únicos. Projeto de exercício do curso de desenvolvimento frontend da EBAC.

## Demonstração

- Aplicação publicada: https://blog-artigos-ten.vercel.app/
- Repositório: https://github.com/karennwanng/blog-artigos

## O que o projeto faz

- A página inicial (`/`) lista os artigos disponíveis, e cada título é um link.
- Cada artigo abre em uma rota dinâmica própria (`/artigos/[slug]`), mostrando título, autor, data e conteúdo.
- Um slug inexistente mostra a página 404.
- Todas as páginas compartilham um rodapé com os links do LinkedIn e do GitHub.

## Decisões técnicas

- **Dados em JSON local** (`data/artigos.json`): dispensa uma API externa e mantém o build independente de serviços de fora.
- **Slug gerado com `slugify`**, uma única vez, em `lib/artigos.ts`. Assim a página inicial e a página do artigo usam sempre o mesmo valor.
- **Server Components assíncronos**: as páginas buscam os dados no servidor, sem `useEffect` e sem `"use client"`.
- **Renderização estática (SSG)** com `generateStaticParams`: cada artigo vira uma página HTML pronta durante o build.
- **SEO por página** com `generateMetadata`: o título é o do artigo, e a descrição usa os 150 primeiros caracteres do conteúdo.
- **`notFound()`** para tratar slugs que não existem.

## Tecnologias

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- slugify

## Estrutura de pastas

```
app/
  artigos/[slug]/page.tsx   página de cada artigo
  footer.tsx                rodapé compartilhado
  globals.css               estilos globais
  layout.tsx                layout geral e metadados padrão
  page.tsx                  página inicial
data/
  artigos.json              conteúdo dos artigos
lib/
  artigos.ts                leitura dos artigos e geração dos slugs
```

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador. Para gerar a versão de produção:

```bash
npm run build
npm start
```

## O que aprendi

- Criar rotas dinâmicas com o App Router.
- Buscar dados em Server Components assíncronos.
- Escolher a estratégia de renderização e gerar páginas estáticas com `generateStaticParams`.
- Definir metadados de SEO diferentes para cada página com `generateMetadata`.
- Publicar uma aplicação Next.js no Vercel.

## Autora

Karen Wang

- [LinkedIn](https://www.linkedin.com/in/karenwanng/)
- [GitHub](https://github.com/karennwanng)
