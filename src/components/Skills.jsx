import { FiCloud, FiCode, FiCpu, FiDatabase, FiGitBranch, FiServer } from 'react-icons/fi';

const experiences = [
  {
    period: 'Août 2025 — Aujourd’hui',
    company: 'DevWise',
    role: 'Ingénieur Logiciel Fullstack – Chef de Projet Technique',
    text: 'SpeedLine (microservices, temps réel, Docker / Kubernetes), ExamBuilder (génération d’examens par RAG, import PDF) et Helpify (modules Nexus, sprints, démonstrations client). Architecture, développement, déploiement et relation client jusqu’à la recette.',
    current: true,
  },
  {
    period: 'Fév. 2025 — Mai 2025',
    company: 'DevWise',
    role: 'Stage de fin d’études (PFE)',
    text: 'Première version d’une application de gestion d’associations (Angular, Spring Boot, MySQL), base du produit Helpify. Paiement en ligne, messagerie instantanée, tableaux de bord, CI/CD GitLab, Docker, Kubernetes et déploiement AWS.',
  },
  {
    period: 'Juin 2024 — Août 2024',
    company: 'DOTCOM',
    role: 'Stage d’ingénieur',
    text: 'Application de gestion d’événements (Node.js, Express, PostgreSQL, Angular) avec tableaux de bord, authentification par rôles et gestion des ateliers, forfaits et inscriptions.',
  },
  {
    period: 'Oct. 2024 — Janv. 2025',
    company: 'Projet',
    role: 'Easy-Recruit – Application de recrutement',
    text: 'Tri automatique des CV à l’aide d’un modèle d’IA et planification des entretiens en fonction des résultats.',
  },
  {
    period: 'Sept. 2023 — Janv. 2024',
    company: 'Projet',
    role: 'Credit App – Achat à crédit',
    text: 'React.js, Spring Boot et MySQL : authentification par rôles, gestion des clients, des transactions et des échéances.',
  },
  {
    period: 'Juil. 2023 — Août 2023',
    company: 'DevWise',
    role: 'Stage d’initiation',
    text: 'Application de gestion de bâtiments avec Spring Boot, Angular et MySQL : développement des modules métier.',
  },
];

const education = [
  { school: 'ENISo', degree: 'Diplôme National d’Ingénieur en Informatique Appliquée · Sousse', period: 'Sept. 2022 — Juin 2025' },
  { school: 'IPEIN', degree: 'Cycle préparatoire, admission au concours national d’entrée aux cycles d’ingénieur · Nabeul', period: '2020 — 2022' },
  { school: 'Langues', degree: 'Arabe : langue maternelle · Français : courant · Anglais : professionnel', period: '' },
];

const expertise = [
  { icon: <FiCode />, title: 'Langages & Frontend', items: ['Java', 'TypeScript / JavaScript', 'Python, SQL', 'Angular, React', 'HTML / CSS'] },
  { icon: <FiServer />, title: 'Backend & Architecture', items: ['Spring Boot', 'Node.js / Express.js', 'API REST, OAuth2', 'Microservices, modulaire', 'API Gateway, temps réel'] },
  { icon: <FiCpu />, title: 'IA', items: ['RAG', 'Intégration de LLM', 'Traitement de documents PDF'] },
  { icon: <FiDatabase />, title: 'Bases de données', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { icon: <FiCloud />, title: 'DevOps & Cloud', items: ['Docker, Docker Compose', 'Kubernetes', 'GitLab CI/CD', 'Nginx, Maven / Nexus', 'AWS, GCP, OVH'] },
  { icon: <FiGitBranch />, title: 'Gestion de projet', items: ['Scrum', 'GitLab, Confluence', 'Recueil du besoin', 'Suivi client, recette'] },
];

const Skills = () => (
  <>
    <section id="experience" className="section section--cream">
      <div className="container experience-layout">
        <div className="experience-sticky">
          <span className="section-index">03 / Parcours</span>
          <h2>Construire,<br />livrer,<br /><em>accompagner.</em></h2>
          <p>Des stages aux produits en production chez DevWise.</p>
          <div className="education-list">
            <span className="education-label">Formation</span>
            {education.map((item) => (
              <article key={item.school}>
                <div><strong>{item.school}</strong>{item.period && <small>{item.period}</small>}</div>
                <p>{item.degree}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="timeline">
          {experiences.map((experience) => (
            <article className="timeline-item" key={`${experience.company}-${experience.period}`}>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-period">
                {experience.period}
                {experience.current && <span className="current-badge">En poste</span>}
              </div>
              <div className="timeline-content">
                <span>{experience.company}</span>
                <h3>{experience.role}</h3>
                <p>{experience.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="expertise" className="section section--light">
      <div className="container">
        <div className="section-heading section-heading--split expertise-heading">
          <div><span className="section-index">04 / Expertise</span><h2>Une stack au service du produit.</h2></div>
          <p>Java / Spring Boot et Angular au quotidien, avec de l’IA, du DevOps et de la gestion de projet.</p>
        </div>

        <div className="expertise-grid">
          {expertise.map((group) => (
            <article className="expertise-card" key={group.title}>
              <div className="expertise-icon">{group.icon}</div>
              <h3>{group.title}</h3>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Skills;
