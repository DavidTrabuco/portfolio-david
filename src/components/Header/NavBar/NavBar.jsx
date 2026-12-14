import { useState } from "react";
import { NavBarStyles as styles } from "./style";
import logo from "../../../share/Logo/Logo.webp";

// A ordem segue a ordem das seções na página.
const links = [
  { nome: "Início", href: "#Home" },
  { nome: "Sobre", href: "#About" },
  { nome: "Projetos", href: "#Projects" },
  { nome: "Tecnologias", href: "#Tech" },
  { nome: "Experiência", href: "#Experience" },
];

export default function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <nav className={styles.backgroundColor} aria-label="Principal">

      {/* Barra principal */}
      <div className={styles.default}>

        <a href="#Home" aria-label="Dev Trabuco, ir para o início" className={styles.logoWrapper}>
          <img src={logo} alt="Logo Portfolio" className={styles.NavbarLogo} />
        </a>

        {/* Links: desktop */}
        <ul className={styles.navCenter}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.itemMenu}>{link.nome}</a>
            </li>
          ))}
        </ul>

        {/* Contato: apenas desktop */}
        <a href="#Contacts" className={styles.button}>Contato</a>

        {/* Hambúrguer: apenas celular */}
        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="menu-celular"
        >
          <span className={`${styles.hamburgerLine} ${menuAberto ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`${styles.hamburgerLine} ${menuAberto ? "opacity-0" : ""}`} />
          <span className={`${styles.hamburgerLine} ${menuAberto ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>

      </div>

      {/* Menu do celular: links e contato */}
      {menuAberto && (
        <div id="menu-celular" className={styles.mobileMenu}>
          {[...links, { nome: "Contato", href: "#Contacts" }].map((link) => (
            <a key={link.href} href={link.href} className={styles.mobileLink} onClick={fecharMenu}>
              {link.nome}
            </a>
          ))}
        </div>
      )}

    </nav>
  );
}
