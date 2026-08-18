# Do Caos ao Controle — Landing Page de Vendas

Landing page de venda direta para um produto digital (e-book + planilha de organização financeira pessoal). Formato de página de vendas clássica (Hero, prova social, dor, solução, conteúdo, depoimentos, oferta com contagem regressiva, FAQ, CTA final), com visual minimalista tipo SaaS.

## Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Componentes no padrão [shadcn/ui](https://ui.shadcn.com/) (Radix UI + CVA), escritos manualmente em `src/components/ui`
- [Lucide](https://lucide.dev/) para ícones

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `src/data/content.ts` — todo o copy do produto (título, preço, depoimentos, FAQ, etc.) centralizado
- `src/components/sections/` — uma seção por arquivo, na ordem em que aparecem na página
- `src/components/layout/` — header, CTA fixo no mobile, contador regressivo, animação de entrada ao rolar
- `src/components/ui/` — primitivos de UI (botão, card, badge, accordion)

## Deploy

Recomendado publicar via [Vercel](https://vercel.com/): importe o repositório, aponte o root directory para `landing-page-vendas-digital` e use os comandos padrão (`npm run build`, saída em `dist`).
