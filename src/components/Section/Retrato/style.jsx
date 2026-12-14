export const RetratoStyles = {
  wrapper: "flex flex-col gap-3",

  quadro: "relative aspect-[3/4] w-full overflow-hidden border border-linha bg-superficie",

  imagem: "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",

  controles: "flex items-center justify-between border border-linha bg-superficie",
  botao: "flex h-11 w-11 items-center justify-center font-display text-2xl leading-none text-tinta transition-colors duration-200 hover:bg-acento hover:text-branco",
  contador: "font-mono text-xs text-rotulo",
};
