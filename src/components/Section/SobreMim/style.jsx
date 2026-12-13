export const SobreMimStyles = {
  // Campo inteiro em azul-marinho: a faixa de cor da folha
  section: "w-full border-t-2 border-tinta bg-azul text-branco",

  container: "mx-auto grid max-w-[1280px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-8 lg:py-24",

  titulo: "font-display text-[clamp(4rem,12vw,6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.01em]",

  textoWrapper: "flex flex-col gap-6",

  descricao: "max-w-[40rem] text-lg leading-relaxed sm:text-xl",

  // Estatísticas como linhas de uma tabela de especificação
  statsWrapper: "mt-4 max-w-[40rem] border-b border-branco",

  statItem: "flex items-baseline justify-between gap-4 border-t border-branco py-3",

  statLabel: "font-mono text-sm uppercase tracking-widest",

  statNumero: "font-display text-4xl font-bold leading-none",
};
