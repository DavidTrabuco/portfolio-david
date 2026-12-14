export const CabeçalhoStyles = {
  grade: "grid lg:grid-cols-[minmax(0,1fr)_22rem]",

  texto: "flex flex-col justify-center gap-6 p-6 sm:p-10 lg:p-14",

  // Chips no estilo de componente
  chips: "flex flex-wrap gap-2",
  chip: "inline-flex items-center gap-2 bg-acento-claro px-3 py-1.5 font-sans text-sm font-semibold text-acento-escuro",
  chipPonto: "h-2 w-2 rotate-45 bg-acento",

  titulo: "font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-tinta",

  tituloDestaque: "text-acento",

  // Etiqueta de cursor, como a de colaboradores no Figma
  cursor: "pointer-events-none absolute left-full top-[55%] ml-2 hidden items-start gap-0.5 whitespace-nowrap sm:flex",
  cursorEtiqueta: "mt-3 bg-acento px-2 py-0.5 font-sans text-xs font-semibold leading-tight tracking-normal text-branco",

  funcao: "font-display text-xl font-bold text-tinta sm:text-2xl",

  descricao: "max-w-[34rem] text-lg leading-relaxed text-tinta-suave sm:text-xl",

  redesLabel: "font-sans text-sm font-semibold text-rotulo",

  redesLista: "flex items-center gap-2",

  redesLink: "flex h-12 w-12 items-center justify-center border border-linha text-tinta transition-colors duration-200 hover:border-acento hover:bg-acento hover:text-branco",

  retrato: "flex flex-col justify-center border-t border-linha p-6 lg:border-l lg:border-t-0",
};
