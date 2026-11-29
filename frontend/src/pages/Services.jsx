import { Link } from 'react-router-dom';
import './Services.css';

const SERVICES_LIST = [
  { slug: 'coupe-coiffage', category: 'Coupes', title: 'Coupe & Brushing Sur-Mesure', duration: '1h00', price: 'À partir de 250 DH', desc: 'Shampoing soin, diagnostic visagiste, coupe et coiffage.' },
  { slug: 'balayage-couleur', category: 'Techniques', title: 'Balayage Lumière & Gloss', duration: '2h30', price: 'À partir de 650 DH', desc: 'Éclaircissement fondu naturel avec patine brillante.' },
  { slug: 'soin-profond', category: 'Soins', title: 'Rituel Réparation Profonde', duration: '45 min', price: 'À partir de 300 DH', desc: 'Hydratation intense à la kératine et vapeur douce.' },
  { slug: 'coiffure-evenement', category: 'Événementiel', title: 'Chignon & Coiffure Mariée', duration: '1h30', price: 'À partir de 450 DH', desc: 'Attache élégante ou wavy longue tenue.' },
];

export default function Services() {
  return (
    <div className="services-page">
      <header className="services-header">
        <Link to="/">← Accueil</Link>
        <h1>Carte des Services</h1>
        <p>Toutes nos prestations incluent un diagnostic personnalisé.</p>
      </header>

      <div className="services-list">
        {SERVICES_LIST.map((srv) => (
          <article key={srv.slug} className="service-item">
            <div>
              <span className="service-badge">{srv.category}</span>
              <h2>{srv.title}</h2>
              <p>{srv.desc}</p>
            </div>
            <div className="service-meta">
              <strong>{srv.price}</strong>
              <span>Durée : {srv.duration}</span>
              <Link to={`/services/${srv.slug}`} className="btn-primary">Voir le détail</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
