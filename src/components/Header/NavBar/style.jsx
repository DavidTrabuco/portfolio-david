export const NavBarStyles = {
  // Barra de ferramentas escura, como a de um editor de design
  backgroundColor: "sticky top-0 z-50 w-full bg-tinta text-branco",

  default: "mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-8",

  // Selo claro para o logo azul aparecer bem sobre o fundo escuro
  logoWrapper: "flex items-center bg-branco px-2 py-1",
  NavbarLogo: "h-7 w-auto",

  navCenter: "hidden items-center gap-1 md:flex",

  itemMenu: "inline-flex min-h-11 items-center px-3 font-sans text-sm font-semibold text-branco/90 transition-colors duration-200 hover:bg-branco/15 hover:text-branco",

  button: "hidden min-h-11 items-center bg-acento px-5 font-sans text-sm font-semibold text-branco transition-colors duration-200 hover:bg-acento-escuro md:inline-flex",

  hamburger: "flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-branco/60 md:hidden",
  hamburgerLine: "h-0.5 w-5 bg-branco transition-all duration-200",

  mobileMenu: "absolute left-0 top-14 flex w-full flex-col border-t border-branco/20 bg-tinta md:hidden",
  mobileLink: "flex min-h-12 items-center border-b border-branco/15 px-4 font-sans text-base font-semibold text-branco hover:bg-branco/10 sm:px-8",
};
