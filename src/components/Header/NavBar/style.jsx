export const NavBarStyles = {
  backgroundColor: "sticky top-0 z-50 w-full border-b-2 border-tinta bg-papel",

  default: "mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8",

  NavbarLogo: "h-10 w-auto",

  // Links desktop: somem no celular
  navCenter: "hidden items-center gap-1 md:flex",

  itemMenu: "inline-flex min-h-11 items-center px-3 font-display text-lg font-semibold uppercase tracking-wide text-tinta transition-colors duration-200 hover:bg-tinta hover:text-papel",

  // Botão de contato: só aparece no desktop
  button: "hidden min-h-11 items-center bg-azul px-5 font-display text-lg font-semibold uppercase tracking-wide text-branco transition-colors duration-200 hover:bg-azul-escuro md:inline-flex",

  // Hambúrguer: só no celular, com alvo de toque de 44px
  hamburger: "flex h-11 w-11 flex-col items-center justify-center gap-1.5 border-2 border-tinta md:hidden",
  hamburgerLine: "h-0.5 w-5 bg-tinta transition-all duration-200",

  // Menu aberto no celular
  mobileMenu: "absolute left-0 top-16 flex w-full flex-col border-b-2 border-tinta bg-papel md:hidden",
  mobileLink: "flex min-h-12 items-center border-t border-tinta px-4 font-display text-xl font-semibold uppercase tracking-wide text-tinta hover:bg-tinta hover:text-papel sm:px-6",
};
