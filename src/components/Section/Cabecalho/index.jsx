import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { CabeçalhoStyles as S } from "./style";
import Retrato from "../Retrato/index";

// Redes sociais do cabeçalho; `nome` vira o rótulo lido por leitores de tela.
const redes = [
  { nome: "LinkedIn", href: "https://www.linkedin.com/in/david-trabuco/", icone: <FaLinkedin size={22} /> },
  { nome: "GitHub", href: "https://github.com/DavidTrabuco", icone: <FaGithub size={22} /> },
  { nome: "Instagram", href: "https://www.instagram.com/davidtrabuco_20/", icone: <FaInstagram size={22} /> },
];

export default function Cabecalho() {
  return (
    <section id="Home" aria-label="Início" className={S.section}>
      <div className={S.container}>
        <div className={S.moldura}>

          <div className={S.grade}>

            <div className={S.texto}>
              <h1 className={S.titulo}>
                <span className="revelar inline-block">Bem Vindo ao meu</span>{" "}
                <span className={`revelar inline-block ${S.tituloDestaque}`} style={{ animationDelay: "0.12s" }}>Portfólio</span>
              </h1>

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

              {/* Arquivo em public/: o nome fixo permite trocar o PDF sem mexer no código */}
              <a
                href={`${import.meta.env.BASE_URL}DAVID_TRABUCO_CV.pdf`}
                download="DAVID_TRABUCO_CV.pdf"
                className={S.botaoCv}
              >
                Baixar CV
              </a>
            </div>

            <div className={S.retrato}>
              <Retrato />
            </div>

          </div>

          {/* Bloco de título da folha: reúne o que identifica o documento */}
          <dl className={S.carimbo}>
            <div className={S.carimboCelula}>
              <dt className={S.carimboRotulo}>Documento</dt>
              <dd className={S.carimboValor}>Portfólio Pessoal</dd>
            </div>
            <div className={S.carimboCelula}>
              <dt className={S.carimboRotulo}>Autor</dt>
              <dd className={S.carimboValor}>David Trabuco</dd>
            </div>
            <div className={S.carimboCelula}>
              <dt className={S.carimboRotulo}>Função</dt>
              <dd className={S.carimboValor}>Desenvolvedor Front-end Junior</dd>
            </div>
            <div className={S.carimboCelula}>
              <dt className={S.carimboRotulo}>Status</dt>
              <dd className={S.carimboValor}>
                <span className={S.carimboPonto} aria-hidden="true" />
                Disponível para oportunidades
              </dd>
            </div>
          </dl>

        </div>
      </div>
    </section>
  );
}
