import Cabecalho from "../Section/Cabecalho/index";
import SobreMim from "../Section/SobreMim/index";
import Projetos from "../Section/Projetos/index";
import Tecnologias from "../Section/Tecnologias/index";
import Experiencia from "./Experiencia";

// Ordem da folha: apresentação, sobre, os projetos como prova, tecnologias e experiência.
export default function Section() {
    return (
        <main>
            <Cabecalho />
            <SobreMim />
            <Projetos />
            <Tecnologias />
            <Experiencia />
        </main>
    )
}
