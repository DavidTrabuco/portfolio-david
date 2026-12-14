import { useState } from "react";
import { RetratoStyles as S } from "./style";
import FotoDavid from "../../../share/o/FotoDavid.webp";
import Photo2 from "../../../share/o/Photo2.webp";
import Photo3 from "../../../share/o/Photo3.webp";

const imagens = [
  // `posicao` guarda o foco do enquadramento: nesta foto, vertical, o rosto fica na parte de cima.
  { src: FotoDavid, alt: "David sorrindo, de óculos e camisa polo preta", posicao: "50% 12%" },
  { src: Photo2, alt: "David - foto profissional" },
  { src: Photo3, alt: "David - terceira foto" },
];

// Retrato de David em quadro de desenho, com troca entre as três fotos.
// Só a foto ativa fica visível; as outras ficam transparentes mas já carregadas, para a troca não piscar.
export default function Retrato() {
  const [ativo, setAtivo] = useState(0);

  const anterior = () => setAtivo((prev) => (prev - 1 + imagens.length) % imagens.length);
  const proximo = () => setAtivo((prev) => (prev + 1) % imagens.length);

  return (
    <div className={S.wrapper}>
      <div className={S.quadro}>
        {imagens.map((img, index) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            className={`${S.imagem} ${index === ativo ? "opacity-100" : "opacity-0"}`}
            aria-hidden={index !== ativo}
            style={{ objectPosition: img.posicao }}
            draggable={false}
            loading={index === 0 ? "eager" : "lazy"}
          />
        ))}
        <span className={`${S.marca} ${S.marcaSE}`} />
        <span className={`${S.marca} ${S.marcaSD}`} />
        <span className={`${S.marca} ${S.marcaIE}`} />
        <span className={`${S.marca} ${S.marcaID}`} />
      </div>

      <div className={S.controles}>
        <button type="button" className={S.botao} onClick={anterior} aria-label="Foto anterior">‹</button>
        <span className={S.contador} aria-live="polite">{ativo + 1} / {imagens.length}</span>
        <button type="button" className={S.botao} onClick={proximo} aria-label="Próxima foto">›</button>
      </div>
    </div>
  );
}
