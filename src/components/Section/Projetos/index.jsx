import { FaArrowRight } from "react-icons/fa";
import { ProjetosStyles as S } from "./style";
import TituloSecao from "../../TituloSecao/index";
import { projetos } from "../../../share/projetos";

// Os cards são montados a partir de share/projetos.js: para incluir um projeto, edite só aquele arquivo.
export default function Projetos() {
  return (
    <section id="Projects" aria-labelledby="titulo-projetos" className={S.section}>
      <div className={S.container}>

        <TituloSecao id="titulo-projetos" antes="Meus" destaque="Projetos" />

        <div className={S.grid}>
          {projetos.map((projeto) => (
            <article key={projeto.id} className={S.card}>

              <div className={S.imagemWrapper}>
                {projeto.imagem ? (
                  <img
                    src={projeto.imagem}
                    alt={projeto.titulo}
                    className={S.imagem}
                    loading="lazy"
                  />
                ) : (
                  <div className={S.capaApi}>
                    <span className={S.capaApiTitulo}>{"{ " + projeto.titulo + " }"}</span>
                    <div className={S.capaApiStack}>
                      {projeto.stack?.map((tec) => (
                        <span key={tec} className={S.capaApiTag}>{tec}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className={S.cardBody}>
                <h3 className={S.cardTitulo}>{projeto.titulo}</h3>

                <p className={S.cardDescricao}>{projeto.descricao}</p>

                {projeto.site && (
                  <a href={projeto.site} className={S.site} target="_blank" rel="noreferrer" aria-label={`Ver site em deploy de ${projeto.titulo}`}>
                    Ver site em deploy
                    <FaArrowRight className={S.linkIcone} aria-hidden="true" />
                  </a>
                )}

                <div className={S.cardFooter}>
                  <span className={S.autorNome}>David Trabuco</span>

                  <a href={projeto.link} className={S.link} target="_blank" rel="noreferrer" aria-label={`Ver projeto ${projeto.titulo} no GitHub`}>
                    Ver projeto no GitHub
                    <FaArrowRight className={S.linkIcone} aria-hidden="true" />
                  </a>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
