import { ExperienciaStyles } from "./style";
import Quadro from "../../Quadro/index";
import TituloSecao from "../../TituloSecao/index";

export default function Experiencia() {

    const experiencia = [
        {
            empresa: "Prefeitura de Salvador - SMS ",
            cargo: "Desenvolvedor Front-End / Design",
            periodo: "05/2026  - até o  momento",
            descricao: [
                "Idealizo e planejo a estrutura das interfaces antes de implementá-las.",
                "Faço a organização e implementação das interfaces de usuário, garantindo uma experiência consistente e responsiva.",
                "Integro telas com APIs REST, tratando estados de carregamento, erros (400, 401, 403, 500) e validação de dados.",
                "Defino com o time de back- end os contratos das APIs: quais campos cada endpoint recebe e devolve.",
                "Investigo bugs na fronteira entre front e back, identificando se a falha está na tela ou na resposta da API."

            ]

        },
    ];
    return (
        <Quadro id="Experience" nome="Experiência" rotuloDe="titulo-experiencia">
            <div className={ExperienciaStyles.container}>

                <TituloSecao id="titulo-experiencia" antes="Minhas" destaque="Experiências" />

                <div className={ExperienciaStyles.containerEmpresas}>
                    {experiencia.map((item) => (
                        <article key={item.empresa} className={ExperienciaStyles.card}>
                            <div className={ExperienciaStyles.cabecalhoCard}>
                                <h3 className={ExperienciaStyles.empresa}>{item.empresa}</h3>
                                <p className={ExperienciaStyles.cargo}>{item.cargo}</p>
                                <span className={ExperienciaStyles.periodo}>{item.periodo}</span>
                            </div>
                            <ul className={ExperienciaStyles.descricao}>
                                {item.descricao.map((desc) => (
                                    <li key={desc}>{desc}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

            </div>
        </Quadro>
    );
}
