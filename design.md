# Douglas Drinks — Design System

Landing page para bartender/coquetelaria de eventos. Objetivo: transmitir sofisticação, festa e confiança para converter em contratação via WhatsApp/Instagram.

## Brand
- Baseado no logo: navy profundo + dourado + vinho.
- Tom: elegante, premium, noturno, festivo.

## Colors
- `--ink`: #0A1230 (navy profundo — fundo principal)
- `--ink-2`: #0E1A44 (navy secundário / cards)
- `--gold`: #E4B champagne -> use #E7C15A (dourado principal)
- `--gold-soft`: #F3D98B (dourado claro / highlights)
- `--wine`: #6E1327 (vinho — acentos, splash)
- `--cream`: #F5EFE0 (texto claro)
- `--muted`: #B9C0D8 (texto secundário)

## Typography
- Display/Headings: **Cinzel** (serif clássica, luxo) — títulos, logo-type.
- Body/UI: **Jost** (geométrica limpa) — parágrafos, botões, labels.
- Hierarquia por tamanho e peso; tracking generoso em títulos (uppercase).

## Layout
- Full-bleed hero com gradiente radial dourado sobre navy + textura noise.
- Seções com respiro amplo (py-24+), largura máx 1100–1200px.
- Galeria em grid assimétrico/masonry das fotos reais.
- Cards de eventos com borda dourada fina + hover lift.
- Botões flutuantes fixos (WhatsApp + Instagram) no canto inferior direito.

## Motion
- Um page-load orquestrado: reveals escalonados no hero.
- Reveal on-scroll suave (fade + translate) via IntersectionObserver.
- Hover lift sutil em cards e imagens; shimmer dourado em CTAs.

## Contatos
- WhatsApp: (82) 99315-0139 → https://wa.me/5582993150139
- Instagram: @douglinhas_drinks18 → https://instagram.com/douglinhas_drinks18

## Anti-patterns
- Sem gradiente roxo em branco, sem grids genéricos de cards arredondados, sem fontes Inter/Roboto.
