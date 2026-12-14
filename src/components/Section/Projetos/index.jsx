import { FaArrowRight } from "react-icons/fa";
import { ProjetosStyles as S } from "./style";
import Quadro from "../../Quadro/index";
import TituloSecao from "../../TituloSecao/index";
import { projetos } from "../../../share/projetos";

// Os cards são montados a partir de share/projetos.js: para incluir um projeto, edite só aquele arquivo.
// Cada projeto é um frame: o nome em cinza acima é decorativo, como o rótulo de frame do Figma.
export default function Projetos() {
  return (
    <Quadro id="Projects" nome="Projetos" rotuloDe="titulo-projetos">
      <div className={S.moldura}>

        <TituloSecao id="titulo-projetos" antes="Meus" destaque="Projetos" />

        <div className={S.grid}>
          {projetos.map((projeto) => (
            <article key={projeto.id} className={S.cardWrapper}>
              <p className={S.rotulo} aria-hidden="true">{projeto.titulo}</p>

              <div className={S.card}>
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
                          <span key={tec} className={S.capaApiTag}>
                            <span className={S.capaApiPonto} aria-hidden="true" />
                            {tec}
                          </span>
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
              </div>
            </article>
          ))}
        </div>

      </div>
    </Quadro>
  );
}
