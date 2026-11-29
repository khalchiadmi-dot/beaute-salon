import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <header className="about-header">
        <Link to="/">← Retour à l'accueil</Link>
        <h1>Notre Histoire & L'Équipe</h1>
        <p>Une passion dédiée à la beauté naturelle de vos cheveux.</p>
      </header>

      <section className="about-story">
        <h2>La Philosophie du Studio</h2>
        <p>Fondé avec l'envie d'offrir un moment de détente absolu, notre salon associe techniques modernes, écoute attentive et produits respectueux de la fibre capillaire.</p>
      </section>

      <section className="about-metrics">
        <div className="metric-box"><h3>+1 500</h3><p>Clientes accompagnées</p></div>
        <div className="metric-box"><h3>10 ans</h3><p>D'expérience en visagisme</p></div>
        <div className="metric-box"><h3>12</h3><p>Formations internationales</p></div>
      </section>

      <section className="about-team-full">
        <h2>Rencontrez Nos Expertes</h2>
        <div className="team-grid">
          <article className="team-card"><h3>Asmae</h3><span>Fondatrice & Visagiste</span><p>Spécialiste des coupes structurées et transformations.</p></article>
          <article className="team-card"><h3>Inès</h3><span>Coloriste Experte</span><p>Maîtrise des balayages fondus et gloss lumineux.</p></article>
          <article className="team-card"><h3>Nadia</h3><span>Spécialiste Soins & Mariage</span><p>Rituels profonds et coiffures événementielles.</p></article>
        </div>
      </section>
    </div>
  );
}
