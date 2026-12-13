export const ProjetosStyles = {
  section: "w-full border-t-2 border-tinta bg-papel",

  container: "mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24",

  // Linhas de 1px entre os cards vêm do fundo de tinta aparecendo pelo gap
  grid: "grid gap-px border-2 border-tinta bg-tinta lg:grid-cols-2",

  card: "flex flex-col bg-papel",

  imagemWrapper: "aspect-[16/9] w-full overflow-hidden border-b border-tinta bg-papel-2",

  imagem: "h-full w-full object-cover",

  // Capa dos projetos sem imagem (APIs)
  capaApi: "flex h-full w-full flex-col items-center justify-center gap-4 bg-azul px-6 text-branco",

  capaApiTitulo: "font-mono text-xl font-medium",

  capaApiStack: "flex flex-wrap justify-center gap-2",

  capaApiTag: "border border-branco px-2.5 py-1 font-mono text-xs",

  cardBody: "flex flex-1 flex-col gap-4 p-6",

  cardTitulo: "font-display text-3xl font-bold uppercase leading-none tracking-wide text-tinta",

  cardDescricao: "flex-1 text-base leading-relaxed text-tinta-suave",

  site: "inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-azul underline underline-offset-4 hover:text-azul-escuro",

  cardFooter: "flex flex-wrap items-center justify-between gap-2 border-t border-tinta pt-3",

  autorNome: "font-mono text-xs uppercase tracking-widest text-tinta-suave",

  link: "inline-flex min-h-11 items-center gap-2 font-semibold text-azul underline underline-offset-4 hover:text-azul-escuro",

  linkIcone: "h-4 w-4",
};
