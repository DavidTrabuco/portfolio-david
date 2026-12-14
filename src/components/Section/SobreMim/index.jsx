import { SobreMimStyles as styles } from "./style";
import Quadro from "../../Quadro/index";

export default function SobreMim() {
  return (
    <Quadro id="About" nome="Sobre" rotuloDe="titulo-sobre">
      <div className={styles.container}>

        <h2 id="titulo-sobre" className={styles.titulo}>DEV WEB</h2>

        <div className={styles.textoWrapper}>

          <p className={styles.descricao}>
            Desenvolvedor Front-end Junior
            <br />
            Trabalho com front-end e design no dia a dia e, fora do expediente, construo APIs em ASP.NET Core
            com PostgreSQL, Docker, autenticação JWT e jobs em background.
            <br />
            Atualmente curso Ciência da Computação e
            entendo os dois lados de uma aplicação: da interface que o usuário vê ao banco de dados que a sustenta.
          </p>

          <dl className={styles.statsWrapper}>
            <div className={styles.statItem}>
              <dt className={styles.statLabel}>Anos estudando</dt>
              <dd className={styles.statNumero}>1+</dd>
            </div>
            <div className={styles.statItem}>
              <dt className={styles.statLabel}>Projetos</dt>
              <dd className={styles.statNumero}>10+</dd>
            </div>
            <div className={styles.statItem}>
              <dt className={styles.statLabel}>Dedicação</dt>
              <dd className={styles.statNumero}>100%</dd>
            </div>
          </dl>

        </div>
      </div>
    </Quadro>
  );
}
