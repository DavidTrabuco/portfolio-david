import { QuadroStyles as S } from "./style";

// Frame da prancheta: o nome aparece em cinza acima, como no Figma, e as alças de seleção
// surgem quando o frame recebe o mouse ou o foco. `nome` é só decorativo (o título real fica dentro).
export default function Quadro({ id, nome, rotuloDe, children }) {
  return (
    <section id={id} aria-labelledby={rotuloDe} className={S.wrapper}>
      <p className={S.rotulo} aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" />
        </svg>
        {nome}
      </p>
      <div className={S.quadro}>
        <span className={`${S.alca} -left-1 -top-1`} aria-hidden="true" />
        <span className={`${S.alca} -right-1 -top-1`} aria-hidden="true" />
        <span className={`${S.alca} -bottom-1 -left-1`} aria-hidden="true" />
        <span className={`${S.alca} -bottom-1 -right-1`} aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}
