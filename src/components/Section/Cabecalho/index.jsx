import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { CabeçalhoStyles as S } from "./style";
import Quadro from "../../Quadro/index";
import Retrato from "../Retrato/index";

// Redes sociais do cabeçalho; `nome` vira o rótulo lido por leitores de tela.
const redes = [
  { nome: "LinkedIn", href: "https://www.linkedin.com/in/david-trabuco/", icone: <FaLinkedin size={22} /> },
  { nome: "GitHub", href: "https://github.com/DavidTrabuco", icone: <FaGithub size={22} /> },
  { nome: "Instagram", href: "https://www.instagram.com/davidtrabuco_20/", icone: <FaInstagram size={22} /> },
];

export default function Cabecalho() {
  return (
    <Quadro id="Home" nome="Início" rotuloDe="titulo-inicio">
      <div className={S.grade}>

        <div className={S.texto}>
          <div className={S.chips}>
            <span className={S.chip}><span className={S.chipPonto} aria-hidden="true" />Portfólio Pessoal</span>
            <span className={S.chip}><span className={S.chipPonto} aria-hidden="true" />Disponível para oportunidades</span>
          </div>

          <h1 id="titulo-inicio" className={S.titulo}>
            <span className="revelar inline-block">Bem Vindo ao meu</span>{" "}
            {/* O cursor fica fora do trecho animado: o recorte da animação cortaria a etiqueta. */}
            <span className={`relative inline-block ${S.tituloDestaque}`}>
              <span className="revelar inline-block" style={{ animationDelay: "0.12s" }}>Portfólio</span>
              <span className={S.cursor} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 1l5.5 14 2-5.5L14 7.5z" fill="currentColor" /></svg>
                <span className={S.cursorEtiqueta}>David Trabuco</span>
              </span>
            </span>
          </h1>

          <p className={S.funcao}>Desenvolvedor Front-end Junior</p>

          <p className={S.descricao}>
            Fique à vontade para explorar, interagir e, se quiser trocar uma ideia
            ou colaborar, a porta está sempre aberta.
          </p>

          <span className={S.redesLabel}>Redes Sociais</span>
          <div className={S.redesLista}>
            {redes.map((rede) => (
              <a key={rede.nome} href={rede.href} className={S.redesLink} target="_blank" rel="noreferrer" aria-label={rede.nome}>
                {rede.icone}
              </a>
            ))}
          </div>
        </div>

        <div className={S.retrato}>
          <Retrato />
        </div>

      </div>
    </Quadro>
  );
}
