export const RetratoStyles = {
  wrapper: "flex flex-col gap-4",

  // Quadro de desenho: moldura de tinta com marcas de canto
  quadro: "relative aspect-[3/4] w-full overflow-hidden border-2 border-tinta bg-papel-2",

  imagem: "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",

  marca: "pointer-events-none absolute h-4 w-4 border-tinta",
  marcaSE: "left-2 top-2 border-l-2 border-t-2",
  marcaSD: "right-2 top-2 border-r-2 border-t-2",
  marcaIE: "bottom-2 left-2 border-b-2 border-l-2",
  marcaID: "bottom-2 right-2 border-b-2 border-r-2",

  controles: "flex items-center justify-between",
  botao: "flex h-11 w-11 items-center justify-center border-2 border-tinta font-display text-2xl leading-none text-tinta transition-colors duration-200 hover:bg-tinta hover:text-papel",
  contador: "font-mono text-sm text-tinta-suave",
};
