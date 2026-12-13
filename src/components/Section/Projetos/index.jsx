import { FaArrowRight } from "react-icons/fa";
import { ProjetosStyles } from "./style";
import { projetos } from "../../../share/projetos";
import PhotoAvatar from "../../../share/o/imagem_circular_transparente.png";

// Os cards são montados a partir de share/projetos.js: para incluir um projeto, edite só aquele arquivo.
export default function Projetos() {
  return (
    <section id="Projects" aria-label="Projetos" className={ProjetosStyles.section}>
 
      <div className={ProjetosStyles.glow} />
 
      <div className={ProjetosStyles.container}>
 
        {/* Cabeçalho */}
        <div className={ProjetosStyles.headerWrapper}>
          <h2 className={ProjetosStyles.titulo}>
            Meus{" "}
            <span className={ProjetosStyles.tituloDestaque}>Projetos</span>
          </h2>
          <div className={ProjetosStyles.divider} />
        </div>
 
        {/* Grid de cards */}
        <div className={ProjetosStyles.grid}>
          {projetos.map((projeto) => (
            <article key={projeto.id} className={ProjetosStyles.card}>
 
              {/* Imagem */}
              <div className={ProjetosStyles.imagemWrapper}>
                {projeto.imagem ? (
                  <>
                    <img
                      src={projeto.imagem}
                      alt={projeto.titulo}
                      className={ProjetosStyles.imagem}
                      loading="lazy"
                    />
                    <div className={ProjetosStyles.imagemOverlay} />
                  </>
                ) : (
                  <div className={ProjetosStyles.capaApi}>
                    <span className={ProjetosStyles.capaApiTitulo}>{"{ " + projeto.titulo + " }"}</span>
                    <div className={ProjetosStyles.capaApiStack}>
                      {projeto.stack?.map((tec) => (
                        <span key={tec} className={ProjetosStyles.capaApiTag}>{tec}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
 
              {/* Corpo */}
              <div className={ProjetosStyles.cardBody}>
 
                <h3 className={ProjetosStyles.cardTitulo}>{projeto.titulo}</h3>
 
                <p className={ProjetosStyles.cardDescricao}>{projeto.descricao}</p>

                {projeto.site && (
                  <a href={projeto.site} className={ProjetosStyles.site} target="_blank" rel="noreferrer">
                    Ver site em deploy 
                     <FaArrowRight className={ProjetosStyles.linkIconeSite} />
                  </a>
                )}
 
                {/* Rodapé */}
                <div className={ProjetosStyles.cardFooter}>
 
                  <div className={ProjetosStyles.autorWrapper}>
                    <img
                      src={PhotoAvatar}
                      alt="David avatar"
                      className={ProjetosStyles.autorAvatar}
                    />
                    <span className={ProjetosStyles.autorNome}>David Trabuco</span>
                  </div>
 
                  <a href={projeto.link} className={ProjetosStyles.link} target="_blank" rel="noreferrer">
                    Ver projeto no GitHub
                    <FaArrowRight className={ProjetosStyles.linkIcone} />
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