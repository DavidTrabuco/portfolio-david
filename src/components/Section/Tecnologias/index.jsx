import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaNetworkWired, FaDocker, FaFigma,
} from "react-icons/fa";
import { SiTailwindcss, SiSwagger, SiTypescript, SiDotnet } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { TechStyles as S } from "./style";
import TituloSecao from "../../TituloSecao/index";

// Os ícones herdam a cor do texto (tinta): as cores de marca estavam sem contraste no fundo escuro.
const tecnologias = [
  { nome: "Figma", icones: [FaFigma] },
  { nome: "React", icones: [FaReact] },
  { nome: "Tailwind CSS", icones: [SiTailwindcss] },
  { nome: "HTML5", icones: [FaHtml5] },
  { nome: "CSS3", icones: [FaCss3Alt] },
  { nome: "JavaScript", icones: [FaJs] },
  { nome: "TypeScript", icones: [SiTypescript] },
  { nome: "Swagger", icones: [SiSwagger] },
  { nome: "C#", icones: [TbBrandCSharp] },
  { nome: ".NET", icones: [SiDotnet] },
  { nome: "Git & GitHub", icones: [FaGitAlt, FaGithub] },
  { nome: "Cisco | Arq. Redes", icones: [FaNetworkWired] },
  { nome: "Docker", icones: [FaDocker] },
];

export default function Tech() {
  return (
    <section id="Tech" aria-labelledby="titulo-tecnologias" className={S.section}>
      <div className={S.container}>

        <TituloSecao id="titulo-tecnologias" antes="Linguagens &" destaque="Tecnologias" />

        <div className={S.moldura}>
        <ul className={S.grid}>
          {tecnologias.map((tech) => (
            <li key={tech.nome} className={S.card}>
              <span className={S.iconeWrapper} aria-hidden="true">
                {tech.icones.map((Icone, i) => <Icone key={i} className={S.icone} />)}
              </span>
              <span className={S.nome}>{tech.nome}</span>
            </li>
          ))}
        </ul>
        </div>

      </div>
    </section>
  );
}
