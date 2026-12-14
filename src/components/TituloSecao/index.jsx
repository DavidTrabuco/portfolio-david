import { TituloSecaoStyles as S } from "./style";

// Título padrão das seções: texto com a palavra de destaque em cor sólida e uma linha de tinta embaixo.
// `id` liga o título à seção por aria-labelledby.
export default function TituloSecao({ id, antes, destaque }) {
  return (
    <div className={S.wrapper}>
      <h2 id={id} className={S.titulo}>
        {antes}{" "}
        <span className={S.destaque}>{destaque}</span>
      </h2>
    </div>
  );
}
