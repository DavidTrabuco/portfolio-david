// Fonte única dos projetos do portfólio.
// Para adicionar um projeto: importe a imagem (se houver) e acrescente um item ao array.
// A seção "Projetos" monta os cards a partir desta lista, na mesma ordem em que aparecem aqui.
//
// Campos:
//   id         identificador único e estável (usado como key do React)
//   titulo     nome exibido no card
//   descricao  texto do card
//   stack      (opcional) tecnologias; sem `imagem`, viram a capa do card
//   imagem     (opcional) captura de tela; sem ela o card usa a capa com o título e a stack
//   site       (opcional) link do deploy
//   link       repositório no GitHub
import ImagemApple from "./Projetos/Projeto_Apple.webp";
import ImagemGerador from "./Projetos/Gerador.webp";
import ImagemPizzaria from "./Projetos/PizzariaHome.webp";
import ImagemA3 from "./Projetos/ProjetoA3.webp";
import ImagemBarber from "./Projetos/barberstudios.webp";
import ImagemCisco from "./Projetos/Cisco.webp";
import ImagemAgenteIA from "./Projetos/AgenteIA.webp";

export const projetos = [
  {
    id: "eventflow-api",
    titulo: "EventFlow API",
    descricao: "API de gestão de eventos e ingressos em ASP.NET Core 10. Autenticação JWT em cookie HttpOnly com sessão revogável, autorização por perfil, PostgreSQL no Docker, jobs em background com Hangfire, envio de e-mail por SMTP e testes automatizados.",
    stack: ["ASP.NET Core 10", "PostgreSQL", "Docker", "Hangfire", "JWT"],
    link: "https://github.com/DavidTrabuco/EventFlowAPI",
  },
  {
    id: "shopflow",
    titulo: "ShopFlow",
    descricao: "API de e-commerce B2C em ASP.NET Core (.NET 10), com foco em confiabilidade de estoque e pagamento. Usa EF Core para migrations, Dapper nas consultas, PostgreSQL no Docker e autenticação JWT em cookie HttpOnly.",
    stack: ["ASP.NET Core 10", "EF Core", "Dapper", "PostgreSQL", "JWT"],
    link: "https://github.com/DavidTrabuco/ShopFlow",
  },
  {
    id: "banking-api",
    titulo: "Banking API",
    descricao: "Meu primeiro projeto em C#: API REST de um banco digital com contas, depósitos, saques, transferências e extrato. Arquitetura em camadas, JWT em cookie HttpOnly, senha com BCrypt e regra que impede o cliente de acessar contas de outros.",
    stack: ["ASP.NET Core 8", "EF Core", "Dapper", "JWT", "React"],
    link: "https://github.com/DavidTrabuco/Banking-API",
  },
  {
    id: "pizzaria-house",
    titulo: "Pizzaria House",
    descricao: "Sistema de gestão de uma pizzaria com React e TypeScript, do código ao deploy. É o projeto em que estou trabalhando atualmente.",
    imagem: ImagemPizzaria,
    site: "https://pizzaria-trabuco.vercel.app",
    link: "https://github.com/DavidTrabuco/Projeto-Pizzaria-TS-React-",
  },
  {
    id: "prototipo-tutoria",
    titulo: "Protótipo TutorIA",
    descricao: "Protótipo de um agente de IA voltado para educação, feito em grupo na faculdade. Fiquei responsável pelo WebApp e usei Docker para rodar a aplicação em ambientes isolados.",
    imagem: ImagemAgenteIA,
    link: "https://github.com/DavidTrabuco/Agente-Tutor-IA-",
  },
  {
    id: "projeto-barbershop",
    titulo: "Projeto BarberShop",
    descricao: "Landing page de uma barbearia feita com React, TypeScript e Tailwind CSS.",
    imagem: ImagemBarber,
    link: "https://github.com/DavidTrabuco/Projeto-BARBER-TS",
  },
  {
    id: "landing-page-apple",
    titulo: "Landing Page Apple",
    descricao: "Refiz minha antiga landing page da Apple, feita só com HTML e CSS, agora usando React e Tailwind CSS.",
    imagem: ImagemApple,
    link: "https://github.com/DavidTrabuco/Projeto-Apple-React-TS",
  },
  {
    id: "crud-eventos-culturais",
    titulo: "CRUD de Eventos Culturais",
    descricao: "Trabalho em grupo da faculdade: um sistema CRUD de eventos culturais em Java puro.",
    imagem: ImagemA3,
    link: "https://github.com/DavidTrabuco/Trabalho-A3-PSC",
  },
  {
    id: "gerador-qr-code",
    titulo: "Gerador de QR Code",
    descricao: "Gerador de QR Code com React, consumindo uma API externa com fetch.",
    imagem: ImagemGerador,
    link: "https://github.com/DavidTrabuco/Gerador-QRCODE",
  },
  {
    id: "trabalho-tcp-ip",
    titulo: "Trabalho TCP/IP",
    descricao: "Meu primeiro projeto da faculdade: simulação de uma rede no Cisco Packet Tracer.",
    imagem: ImagemCisco,
    link: "https://github.com/DavidTrabuco/Trabalho-Faculdade-TCP-IP",
  },
];
