# Design

Sistema visual do portfólio de David Trabuco: uma **folha de desenho técnico**. Registro do que foi construído, não uma proposta. Os tokens vivem em `src/index.css`.

## Ideia

O site é uma ficha técnica de engenharia: moldura de tinta, grade de linhas finas, bloco de título e tabelas de especificação. Recusa o visual escuro com azul e brilho que todo template de dev usa.

## Cor

Estratégia: **Committed**, com um único ultramarino saturado em campos inteiros (a faixa do Sobre e as capas das APIs).

| Token | Valor | Uso |
|---|---|---|
| `papel` | `#f1f2ee` | fundo da página |
| `papel-2` | `#e4e6df` | fundo atrás de imagens |
| `tinta` | `#12151c` | texto, bordas e rodapé |
| `tinta-suave` | `#3d4451` | texto secundário |
| `azul` | `#1b3bff` | destaque, links, campos de cor |
| `azul-escuro` | `#0f24b8` | hover do azul |
| `branco` | `#ffffff` | texto sobre azul |

Cor só entra por token. Não há gradiente, vidro nem brilho borrado.

## Tipografia

Hospedada em `src/share/fonts/`.

- **Barlow Condensed** (600, 700, 800): títulos e rótulos, em caixa alta.
- **Barlow** (400, 500, 600): texto corrido.
- **JetBrains Mono** (400, 500): só para dados: stack, rótulos do bloco de título, contador, nome do autor.

Título principal: `clamp(3.25rem, 9vw, 6rem)`, altura de linha 0.92.

## Forma e materiais

- Linhas de 2px em tinta para a moldura e as divisões de seção; 1px para as células de tabela.
- Sem sombra, sem cantos arredondados, sem sobreposição de camadas.
- Marcas de canto no retrato, como em um quadro de desenho.
- Células de grade feitas com bordas de 1px; a moldura esconde a última coluna e linha de bordas.

## Componentes

- **Bloco de título** (herói): quatro células (Documento, Autor, Função, Status) sob a moldura.
- **Tabela de especificação**: estatísticas do Sobre.
- **Lista de materiais**: tecnologias, ícones em tinta.
- **Card de projeto**: imagem ou capa azul com a stack, título, descrição e dois links.
- **Título de seção**: `TituloSecao`, com a palavra de destaque em azul sólido.

## Movimento

Um único momento: a entrada do título da primeira tela (`.revelar`). Fica desligado com `prefers-reduced-motion`. O resto são trocas de cor de 200ms no hover.

## Acessibilidade

Foco visível de 3px em azul, alvos de toque de pelo menos 44px, `lang="pt-BR"`, seções com `aria-labelledby`, links de projeto com nome do projeto no rótulo, carrossel e menu com rótulos e estado.
