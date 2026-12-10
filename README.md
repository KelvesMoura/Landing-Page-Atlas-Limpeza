# Atlas Limpeza e Conservação

Landing page da Atlas, replicada do projeto Lovable "Atlas Limpeza"
(`86fec1c6-3922-489f-88c9-3136ba62f895`, publicado em https://atlas-limpeza.lovable.app).

## Stack

- TanStack Start (React 19 + TanStack Router, SSR) sobre Vite 8
- TypeScript
- Tailwind CSS v4 + tw-animate-css
- shadcn/ui (estilo new-york) + Radix UI + lucide-react
- Vitest + Testing Library

## Rodando localmente

Requer Node.js 22+ (ou bun).

```sh
npm i
npm run dev
```

As fotos dos serviços e do antes/depois ficam em `src/assets/fotos/` e vão junto
no build. O logo e o favicon ainda vêm do site
publicado no Lovable (URLs em `src/assets/*.asset.json` e `src/routes/__root.tsx`).

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (Nitro, alvo Cloudflare por padrão) |
| `npm run preview` | Pré-visualiza o build |
| `npm test` | Roda os testes (regras de atendimento e rota `/`) |
| `npm run lint` / `npm run format` | ESLint / Prettier |

## Estrutura

```
src/
  routes/__root.tsx      shell HTML, fontes, 404 e página de erro
  routes/index.tsx       a landing page inteira (menu, serviços, antes/depois, contato)
  lib/atlas.ts           dados de contato e regras (WhatsApp, 100 km, 3 dias, equipe)
  styles.css             tema Tailwind v4 + todo o CSS das seções
  components/ui/         componentes shadcn/ui (o site usa só o Button)
  assets/fotos/          fotos reais de antes/depois (webp)
  assets/*.asset.json    logo (ainda no CDN do Lovable)
```

## Movimento e interações

O site não usa biblioteca de animação: o movimento vem de CSS e de estado React.

- `.hero-enter`: o texto do hero sobe 18px e aparece aos poucos em 0,8s (`@keyframes arrive`)
- `.service-card:hover img`: zoom de 4% em 0,6s
- "Saiba mais": abre um card por vez (`useState<number | null>`)
- Antes/depois: um `<input type="range">` invisível controla `--comparison-position`
- Abas de projeto: trocam as fotos e voltam o controle para 50%
- `prefers-reduced-motion`: desliga todas as animações e transições
