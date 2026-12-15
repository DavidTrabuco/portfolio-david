export const CabeçalhoStyles = {
  section: "w-full bg-papel",

  container: "mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12",

  // Moldura da folha: duas colunas e a faixa de bloco de título embaixo
  moldura: "border-2 border-tinta",

  grade: "grid lg:grid-cols-[minmax(0,1fr)_24rem]",

  texto: "flex flex-col justify-center gap-6 p-6 sm:p-10 lg:p-14",

  titulo: "font-display text-[clamp(3.25rem,9vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.01em] text-tinta",

  tituloDestaque: "text-azul",

  descricao: "max-w-[34rem] text-lg leading-relaxed text-tinta-suave sm:text-xl",

  redesLabel: "font-mono text-xs uppercase tracking-widest text-tinta-suave",

  redesLista: "flex items-center gap-3",
  botaoCv: "mt-6 inline-flex min-h-12 w-fit items-center justify-center border-2 border-azul bg-azul px-6 font-mono text-sm uppercase tracking-widest text-branco transition-colors duration-200 hover:bg-azul-escuro hover:border-azul-escuro",

  redesLink: "flex h-12 w-12 items-center justify-center border-2 border-tinta text-tinta transition-colors duration-200 hover:bg-azul hover:text-branco hover:border-azul",

  retrato: "border-t-2 border-tinta p-6 lg:border-l-2 lg:border-t-0",

  // Bloco de título da folha
  carimbo: "grid border-t-2 border-tinta sm:grid-cols-2 lg:grid-cols-4",
  carimboCelula: "flex flex-col gap-1 border-b border-tinta p-4 last:border-b-0 sm:odd:border-r sm:nth-[n+3]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0",
  carimboRotulo: "font-mono text-[0.7rem] uppercase tracking-widest text-tinta-suave",
  carimboValor: "flex items-center gap-2 font-display text-xl font-semibold uppercase tracking-wide text-tinta",
  carimboPonto: "h-2 w-2 bg-azul",
};
