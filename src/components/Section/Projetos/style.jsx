export const ProjetosStyles = {
  // Cada projeto é um frame próprio na prancheta
  wrapper: "mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-8 lg:py-8",

  moldura: "p-6 sm:p-10 lg:p-14",

  grid: "grid gap-x-6 gap-y-8 lg:grid-cols-2",

  cardWrapper: "group/quadro flex flex-col",

  rotulo: "mb-2 flex items-center gap-1.5 font-sans text-sm font-semibold text-rotulo transition-colors duration-200 group-hover/quadro:text-acento group-focus-within/quadro:text-acento",

  card: "relative flex flex-1 flex-col border border-linha bg-quadro transition-colors duration-200 group-hover/quadro:border-acento group-focus-within/quadro:border-acento",

  imagemWrapper: "aspect-[16/9] w-full overflow-hidden border-b border-linha bg-superficie",

  imagem: "h-full w-full object-cover",

  // Capa dos projetos sem imagem (APIs): tags no estilo de componente
  capaApi: "flex h-full w-full flex-col items-center justify-center gap-4 bg-acento-claro px-6 text-acento-escuro",

  capaApiTitulo: "font-mono text-lg font-medium",

  capaApiStack: "flex flex-wrap justify-center gap-2",

  capaApiTag: "inline-flex items-center gap-1.5 bg-quadro px-2.5 py-1 font-mono text-xs text-tinta",

  capaApiPonto: "h-1.5 w-1.5 rotate-45 bg-acento",

  cardBody: "flex flex-1 flex-col gap-4 p-6",

  cardTitulo: "font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-tinta",

  cardDescricao: "flex-1 text-base leading-relaxed text-tinta-suave",

  site: "inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-acento underline underline-offset-4 hover:text-acento-escuro",

  cardFooter: "flex flex-wrap items-center justify-between gap-2 border-t border-linha pt-3",

  autorNome: "font-mono text-xs text-rotulo",

  link: "inline-flex min-h-11 items-center gap-2 font-semibold text-acento underline underline-offset-4 hover:text-acento-escuro",

  linkIcone: "h-4 w-4",
};
