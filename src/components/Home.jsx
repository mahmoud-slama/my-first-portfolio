import { FiArrowDown, FiArrowUpRight, FiDownload, FiMapPin } from 'react-icons/fi';
import profile from '../assests/profil.jpg';

const Home = () => (
  <section id="home" className="hero">
    <div className="hero-grid" aria-hidden="true" />
    <div className="container hero-inner">
      <div className="hero-copy reveal">
        <div className="eyebrow"><span className="status-dot" />Fullstack · Java / Spring Boot · Angular</div>
        <h1>Mahmoud Slama, <span>ingénieur logiciel fullstack.</span></h1>
        <p className="hero-lead">
          Diplômé de l’ENISo, chef de projet technique chez DevWise. Je conçois l’architecture, développe les
          fonctionnalités clés, gère les déploiements et accompagne les clients du recueil du besoin jusqu’à la recette.
        </p>

        <div className="hero-actions">
          <a className="button button--primary" href="#projects">Découvrir mes projets <FiArrowDown aria-hidden="true" /></a>
          <a className="button button--ghost" href={`${process.env.PUBLIC_URL}/cv-mahmoud-slama.pdf`} target="_blank" rel="noreferrer">
            Télécharger mon CV <FiDownload aria-hidden="true" />
          </a>
        </div>

        <div className="hero-meta">
          <span><FiMapPin aria-hidden="true" /> Nabeul, Tunisie</span>
          <span><span className="status-dot" /> Ouvert à une mission fullstack, architecture et IA</span>
        </div>
      </div>

      <div className="hero-visual reveal reveal--delay">
        <div className="portrait-frame">
          <img src={profile} alt="Mahmoud Slama, ingénieur logiciel fullstack" />
          <div className="portrait-gradient" />
          <div className="portrait-caption">
            <span>Actuellement</span>
            <strong>Chef de Projet Technique</strong>
            <small>DevWise · depuis août 2025</small>
          </div>
        </div>
        <a className="hero-link-card" href="https://speedlineapp.tn" target="_blank" rel="noreferrer">
          <span>Dernier produit livré</span><strong>Speedline</strong><FiArrowUpRight aria-hidden="true" />
        </a>
        <span className="orbit-label orbit-label--one">Architecture</span>
        <span className="orbit-label orbit-label--two">Leadership</span>
      </div>
    </div>

    <div className="container hero-stats" aria-label="Chiffres clés">
      <div><strong>3</strong><span>produits en ligne</span></div>
      <div><strong>4</strong><span>applications dans l’écosystème SpeedLine</span></div>
      <div><strong>IA</strong><span>RAG et import de documents (ExamBuilder)</span></div>
      <div><strong>2025</strong><span>Ingénieur diplômé ENISo</span></div>
    </div>
  </section>
);

export default Home;
