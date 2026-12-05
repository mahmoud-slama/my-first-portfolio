import { FiCheck, FiCode, FiLayers, FiUsers } from 'react-icons/fi';

const pillars = [
  { number: '01', icon: <FiUsers />, title: 'Cadrer', text: 'Recueillir le besoin, valider les maquettes, rédiger et estimer les user stories, puis organiser les sprints.' },
  { number: '02', icon: <FiLayers />, title: 'Concevoir', text: 'Architectures microservices et modulaires, API Gateway, temps réel, modules réutilisables publiés sur Nexus.' },
  { number: '03', icon: <FiCode />, title: 'Livrer', text: 'Développer, tester et déployer avec Docker, Kubernetes et GitLab CI/CD, puis suivre les retours client.' },
];

const About = () => (
  <section id="about" className="section section--light">
    <div className="container">
      <div className="section-heading section-heading--split">
        <div><span className="section-index">01 / À propos</span><h2>Du besoin client à la production.</h2></div>
        <div className="section-intro">
          <p>Chez DevWise, je suis responsable technique de plusieurs produits en production : je participe à la conception de l’architecture, je développe les fonctionnalités clés et je suis l’interlocuteur des clients, du recueil du besoin jusqu’à la recette.</p>
          <p>Je travaille principalement avec Java / Spring Boot et Angular, et j’ai intégré des fonctionnalités d’IA dans un produit EdTech (génération d’examens, import de documents). Je souhaite rejoindre une mission qui combine développement fullstack, architecture logicielle et IA.</p>
          <div className="proof-line"><FiCheck /> Fullstack · Architecture · IA</div>
        </div>
      </div>

      <div className="pillars-grid">
        {pillars.map((pillar) => (
          <article className="pillar-card" key={pillar.title}>
            <div className="pillar-top"><span className="pillar-icon">{pillar.icon}</span><span className="pillar-number">{pillar.number}</span></div>
            <h3>{pillar.title}</h3><p>{pillar.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
