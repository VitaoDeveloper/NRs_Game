# NR em Jogo: instruções para o agente de código

## 1. Contexto

"NR em Jogo" (nome provisório) é um jogo web educativo sobre Normas Regulamentadoras (NRs) de segurança do trabalho. Terá dois modos:

- **Achar violações** (`/desafio`): o jogador vê um cenário pronto, aponta o que viola as normas e classifica cada violação (NR, tipo de risco, gravidade).
- **Montar cenário** (`/criativo`): o jogador monta o próprio cenário arrastando elementos e usa "inspecionar" para ver se ele respeita as normas.

Decisão de arquitetura para as próximas etapas (não implementar agora, mas não atrapalhar): um **motor de regras determinístico em TypeScript puro** julga os cenários e calcula a pontuação. IA entra depois só como apoio (explicar violações, gerar cenários). Por isso a lógica de domínio deve ficar separada da interface.

## 2. Escopo desta etapa

Implementar **apenas**:

1. Esqueleto do projeto (Vite + React + TypeScript).
2. Design tokens e estilos globais (claro e escuro).
3. Tela inicial (`/`) com os dois botões de modo.
4. Duas rotas placeholder (`/desafio` e `/criativo`) com mensagem "em construção" e link para voltar.
5. Configuração de deploy no Netlify.

**Fora do escopo:** motor de regras, drag and drop, cenários, backend, IA, testes de domínio, i18n.

## 3. Stack

- Vite + React 18 + TypeScript (modo estrito)
- `react-router-dom` (BrowserRouter)
- CSS puro com CSS Modules e variáveis CSS. **Não usar Tailwind nem biblioteca de componentes**: o visual depende de tokens próprios.
- Fontes self-hosted: `@fontsource/bagel-fat-one` e `@fontsource/nunito` (pesos 500 e 800 da Nunito). Não usar link para Google Fonts.
- Gerenciador: npm.

Comandos iniciais:

```bash
npm create vite@latest nr-em-jogo -- --template react-ts
cd nr-em-jogo
npm i react-router-dom @fontsource/bagel-fat-one @fontsource/nunito
```

## 4. Estrutura de pastas

```
src/
  main.tsx
  app/
    App.tsx              # rotas
  pages/
    Home/Home.tsx
    Home/Home.module.css
    Desafio/Desafio.tsx          # placeholder
    Criativo/Criativo.tsx        # placeholder
    Placeholder.module.css       # estilo compartilhado dos placeholders
  components/
    ModeCard/ModeCard.tsx
    ModeCard/ModeCard.module.css
    HazardStripe/HazardStripe.tsx
    HazardStripe/HazardStripe.module.css
  styles/
    tokens.css           # variáveis de cor, borda, sombra, tipografia
    global.css           # reset e estilos de body
  domain/                # vazio por enquanto (apenas .gitkeep)
public/
  _redirects             # /*  /index.html  200
netlify.toml
```

## 5. Design tokens (`styles/tokens.css`)

Estilo: neo-brutalista. Bordas grossas, sombras duras sem desfoque, cantos bem arredondados.

| Token | Claro | Escuro |
|---|---|---|
| `--bg` | `#ffe14d` | `#231f5c` |
| `--ink` | `#1b1a3a` | `#fff3b0` |
| `--card` | `#fffdf0` | `#2e2a78` |
| `--shadow` | `#1b1a3a` | `#0d0b2b` |
| `--a` (modo desafio) | `#3a2bff` | `#ffe14d` |
| `--a-ink` | `#ffffff` | `#1b1a3a` |
| `--b` (modo criativo) | `#ff3b6b` | `#ff6b8e` |
| `--b-ink` | `#ffffff` | `#1b1a3a` |

Outros tokens:

- `--border: 4px solid var(--ink)`
- `--radius-card: 28px`
- `--shadow-card: 8px 8px 0 var(--shadow)`
- `--font-display: "Bagel Fat One", "Arial Black", system-ui, sans-serif`
- `--font-body: "Nunito", system-ui, sans-serif`

Tema escuro: aplicar automaticamente com `@media (prefers-color-scheme: dark)` em `:root:not([data-theme="light"])` e também em `:root[data-theme="dark"]`. Nesta etapa não haverá botão de troca de tema, mas os seletores devem existir.

## 6. Estilos globais (`styles/global.css`)

- `* { box-sizing: border-box; }`
- `html, body { margin: 0; min-height: 100%; }`
- `body`: fundo `var(--bg)`, cor `var(--ink)`, `font-family: var(--font-body)`, `font-weight: 500`, `min-height: 100vh`, `display: flex; flex-direction: column; align-items: center`, `padding: 2rem 1.25rem 3rem`.
- `meta viewport` com `viewport-fit=cover` e padding de `env(safe-area-inset-*)` no `:root`.
- `@media (prefers-reduced-motion: reduce)`: remover transições e animações.
- `index.html`: `lang="pt-BR"`, `<title>NR em Jogo</title>`, favicon emoji ⚠️ (SVG inline em data URI).

## 7. Tela inicial (`pages/Home`)

Ordem vertical, tudo centralizado no eixo central da página:

1. **`HazardStripe`**: faixa decorativa (`aria-hidden`), `height: 1.1rem`, borda `var(--border)`, `border-radius: 999px`, fundo `repeating-linear-gradient(-45deg, var(--ink) 0 14px, var(--bg) 14px 28px)`, largura `min(100%, 36rem)`.
2. **Título `<h1>`** com duas linhas: "NR em" e "Jogo". Fonte `--font-display`, peso 400, `font-size: clamp(2.6rem, 10vw, 5.5rem)`, `line-height: 1`, centralizado, `transform: rotate(-2deg)`, margem `1.75rem 0 .5rem`.
3. **Subtítulo** `<p>`: "Aprenda as normas de segurança do trabalho encontrando o que está errado." Centralizado, `max-width: 36ch`, `font-size: 1.15rem`, margem inferior `2.25rem`.
4. **Grade de modos** com dois `ModeCard`.
5. **Rodapé** `<footer>`: "Protótipo da tela inicial. O nome do jogo é provisório." Fonte `.9rem`, opacidade `.8`, centralizado, `margin-top: auto`, `padding-top: 3rem`.

### Grade de modos (ajuste pedido: mais espaçamento e mais perto do eixo central)

- `display: grid; gap: 2.5rem;`
- `width: min(100%, 36rem)` (mais estreita que a versão anterior, para aproximar os botões do eixo central), `margin-inline: auto`.
- `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));`
- Em telas estreitas os cards empilham em uma coluna mantendo o mesmo `gap`.

### `ModeCard`

Props: `to: string`, `icon: string` (emoji), `title: string`, `description: string`, `variant: "a" | "b"`.

- Renderizar como `<Link to={to}>` (é navegação, então deve ser âncora e não `<button>`).
- Layout: coluna, `gap: .75rem`, `padding: 1.5rem`, `min-height: 15rem`, `text-align: left`, `text-decoration: none`.
- Borda `var(--border)`, `border-radius: var(--radius-card)`, `box-shadow: var(--shadow-card)`.
- Cores: variante `a` usa `--a` e `--a-ink`; variante `b` usa `--b` e `--b-ink`.
- Ícone: `font-size: 3rem`, `line-height: 1`, `aria-hidden="true"`.
- Título: `--font-display`, peso 400, `font-size: clamp(1.7rem, 5vw, 2.2rem)`, `line-height: 1.05`.
- Descrição: peso 800, `font-size: 1.05rem`, `max-width: 28ch`.
- `:active`: `transform: translate(6px, 6px); box-shadow: 2px 2px 0 var(--shadow);`, com `transition: transform .1s, box-shadow .1s`.
- `:focus-visible`: `outline: 4px dashed var(--ink); outline-offset: 5px;`.

### Conteúdo dos dois cards

| | Card A | Card B |
|---|---|---|
| Rota | `/desafio` | `/criativo` |
| Ícone | 🔍 | 🏗️ |
| Título | Achar violações | Montar cenário |
| Descrição | Veja o cenário, aponte o que está errado e diga qual NR foi violada. | Arraste os elementos e descubra se o seu cenário respeita as normas. |
| Variante | `a` | `b` |

## 8. Rotas placeholder

`/desafio` e `/criativo` mostram: `HazardStripe`, um `<h1>` com o nome do modo (mesmos títulos dos cards), o texto "Esta tela ainda está em construção." e um `Link` "Voltar ao início" estilizado como botão (borda `var(--border)`, `border-radius: 999px`, `padding: .8rem 1.6rem`, fundo `var(--card)`, sombra `5px 5px 0 var(--shadow)`, peso 800). Rota `*` redireciona para `/`.

## 9. Deploy (Netlify)

- `netlify.toml`: build `npm run build`, publish `dist`.
- `public/_redirects` com `/*  /index.html  200` para o BrowserRouter funcionar em links diretos.

## 10. Critérios de aceite

- `npm run dev` abre a tela inicial sem erros ou avisos no console; `npm run build` e `npx tsc --noEmit` passam.
- A tela inicial é visualmente fiel às especificações acima, em claro e em escuro (alternar pelo tema do sistema).
- Os dois cards ficam lado a lado com `gap` de 2.5rem a partir de aproximadamente 600px de largura e empilham abaixo disso, sempre centralizados no eixo da página.
- Navegação por teclado: Tab alcança os dois cards, o foco é claramente visível e Enter navega.
- Acessar `/desafio` e `/criativo` diretamente pela URL funciona e o link "Voltar ao início" retorna à home.
- Sem estilos inline além de casos inevitáveis; todo o visual vem de tokens.
- TypeScript estrito, sem `any`.

## 11. Próximas etapas (apenas para contexto, não implementar)

1. Tipos de domínio (`Elemento`, `Regra`, `Violacao`) e motor de regras com NR-6, NR-10 e NR-35.
2. Modo criativo: tabuleiro com `dnd-kit` e botão "inspecionar".
3. Modo desafio: cenários em JSON e classificação das violações.
4. Backend (NestJS) com proxy para IA, limite de uso e cache por hash do cenário.

Observação de conteúdo: ao escrever as regras, conferir os itens no texto vigente de cada NR no site oficial do Ministério do Trabalho e Emprego.
