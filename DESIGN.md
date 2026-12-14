# Design

Opção B do portfólio de David Trabuco: uma **prancheta de design**. Registro do que foi construído, não uma proposta. Os tokens vivem em `src/index.css`. A opção A (ficha técnica) está na branch `feat/dados-unicos-e-redesign`.

## Ideia

Cada seção é um frame em uma tela de pontos, com o nome em cinza acima, como no Figma. Os projetos são telas na prancheta. Recusa o visual escuro com brilho de template de dev e também o papel técnico da opção A.

## Cor

Estratégia: **Restrained**, com um único violeta escuro para seleção, links e tags.

| Token | Valor | Uso |
|---|---|---|
| `canvas` | `#e8e9ec` | tela de fundo, com grade de pontos (`ponto` `#c3c6cc`) |
| `quadro` | `#ffffff` | frames e cards |
| `superficie` | `#f4f4f6` | painéis, tecnologias, estatísticas |
| `linha` | `#d3d5da` | bordas de 1px |
| `tinta` | `#1a1c20` | texto e barras escuras |
| `tinta-suave` | `#474c55` | texto secundário |
| `rotulo` | `#565b65` | rótulo de frame |
| `acento` | `#4c34b5` | seleção, links, destaque |
| `acento-escuro` | `#392891` | hover |
| `acento-claro` | `#ece9fa` | chips e capas de API |

Cor só entra por token. Sem gradiente, vidro nem brilho.

## Tipografia

Hospedada em `src/share/fonts/`.

- **Bricolage Grotesque** (600, 700, 800): títulos.
- **Hanken Grotesk** (400, 500, 600): texto e interface.
- **Spline Sans Mono** (400, 500): só para dados (contador, nome do autor, estatísticas, capa das APIs).

Título principal: `clamp(2.5rem, 6vw, 4.5rem)`, altura de linha 0.98.

## Componentes

- **Quadro**: frame com rótulo acima e quatro alças de seleção que surgem no hover e no foco.
- **Chips**: componentes com losango violeta (Portfólio Pessoal, Disponível para oportunidades, tags de stack).
- **Etiqueta de cursor**: o nome do autor apontando para o título.
- **Painel de propriedades**: estatísticas do Sobre.
- **Painel de ativos**: tecnologias, um bloco por item.
- **Barra de ferramentas**: navegação fixa, escura, com o logo sobre um selo claro.

## Movimento

Um único momento: a entrada do título (`.revelar`), desligada com `prefers-reduced-motion`. O resto são trocas de cor de 200ms.

## Acessibilidade

Foco visível de 2px em violeta, alvos de toque de pelo menos 44px, `lang="pt-BR"`, seções com `aria-labelledby`, rótulos decorativos com `aria-hidden`, links de projeto com o nome do projeto no rótulo.
