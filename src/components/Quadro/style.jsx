export const QuadroStyles = {
  // O grupo permite que a seleção (borda e alças) apareça com o mouse ou o foco dentro do frame.
  wrapper: "group/quadro mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-8 lg:py-8",

  rotulo: "mb-2 flex items-center gap-1.5 font-sans text-sm font-semibold text-rotulo transition-colors duration-200 group-hover/quadro:text-acento group-focus-within/quadro:text-acento",

  quadro: "relative border border-linha bg-quadro transition-colors duration-200 group-hover/quadro:border-acento group-focus-within/quadro:border-acento",

  // Alças de seleção nos quatro cantos
  alca: "pointer-events-none absolute z-10 h-2 w-2 border border-acento bg-quadro opacity-0 transition-opacity duration-200 group-hover/quadro:opacity-100 group-focus-within/quadro:opacity-100",
};
