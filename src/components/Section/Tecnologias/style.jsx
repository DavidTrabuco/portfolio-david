export const TechStyles = {
  section: "w-full border-t-2 border-tinta bg-papel",

  container: "mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24",

  // Lista de materiais: células separadas por linhas de 1px
  // A moldura esconde a última coluna e a última linha de bordas; assim células vazias no fim ficam em branco, sem preencher de tinta.
  moldura: "overflow-hidden border-2 border-tinta",

  grid: "-mb-px -mr-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",

  card: "group flex min-h-24 items-center gap-4 border-b border-r border-tinta bg-papel p-5 text-tinta transition-colors duration-200 hover:bg-azul hover:text-branco",

  iconeWrapper: "flex shrink-0 items-center gap-1",

  icone: "h-8 w-8",

  nome: "font-display text-xl font-semibold uppercase leading-tight tracking-wide",
};
