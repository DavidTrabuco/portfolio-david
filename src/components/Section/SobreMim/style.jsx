export const SobreMimStyles = {
  container: "grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16 lg:p-14",

  titulo: "font-display text-[clamp(3.5rem,10vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.02em] text-acento",

  textoWrapper: "flex flex-col gap-6",

  descricao: "max-w-[40rem] text-lg leading-relaxed text-tinta-suave sm:text-xl",

  // Estatísticas como o painel de propriedades de um editor de design
  statsWrapper: "mt-2 max-w-[40rem] border border-linha bg-superficie",

  statItem: "flex items-baseline justify-between gap-4 border-b border-linha px-4 py-3 last:border-b-0",

  statLabel: "font-sans text-sm font-semibold text-rotulo",

  statNumero: "font-mono text-xl font-medium text-tinta",
};
