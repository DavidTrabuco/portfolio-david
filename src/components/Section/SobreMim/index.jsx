import { SobreMimStyles as styles } from "./style";

export default function SobreMim() {
  return (
    <section id="About" aria-labelledby="titulo-sobre" className={styles.section}>
      <div className={styles.container}>

        <h2 id="titulo-sobre" className={styles.titulo}>DEV WEB</h2>

        <div className={styles.textoWrapper}>

          <p className={styles.descricao}>
            Sou desenvolvedor front-end júnior e trabalho com front-end e design no dia a dia na Prefeitura de Salvador.
            Hoje estou me aprofundando em interface e design e aprendendo Figma para planejar melhor as telas antes de construí-las.
            Também já construí APIs em ASP.NET Core com PostgreSQL e Docker, o que me ajuda a conversar com o back-end.
            Curso Ciência da Computação.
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
    </section>
  );
}
