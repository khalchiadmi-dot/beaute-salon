import { useParams, Link } from 'react-router-dom';
import './ServiceDetail.css';

const DETAILS = {
  'coupe-coiffage': { title: 'Coupe & Brushing Sur-Mesure', price: '250 DH - 350 DH', duration: '1h00', steps: ['Diagnostic morphologique', 'Bain traitant & massage', 'Coupe personnalisée', 'Brushing ou wavy'] },
  'balayage-couleur': { title: 'Balayage Lumière & Gloss', price: '650 DH - 950 DH', duration: '2h30', steps: ['Analyse de votre base', 'Application des mèches à main levée', 'Patine Gloss & soin protecteur', 'Coiffage final'] },
  'soin-profond': { title: 'Rituel Réparation Profonde', price: '300 DH - 450 DH', duration: '45 min', steps: ['Diagnostic du cuir chevelu', 'Application du masque actif', 'Pose sous vapeur douce', 'Séchage naturel'] },
  'coiffure-evenement': { title: 'Chignon & Coiffure Mariée', price: '450 DH - 800 DH', duration: '1h30', steps: ['Essai et choix du style', 'Préparation de la texture', 'Montage et fixation longue durée', 'Finitions brillance'] },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = DETAILS[slug] || DETAILS['coupe-coiffage'];

  return (
    <div className="detail-page">
      <Link to="/services" className="back-link">← Tous les services</Link>
      <div className="detail-card">
        <h1>{service.title}</h1>
        <div className="detail-tags">
          <span>Tarif : <strong>{service.price}</strong></span>
          <span>Durée : <strong>{service.duration}</strong></span>
        </div>

        <h3>Déroulé de la prestation</h3>
        <ol className="detail-steps">
          {service.steps.map((step, i) => <li key={i}>{step}</li>)}
        </ol>

        <Link to="/contact" className="btn-primary">Réserver cette prestation</Link>
      </div>
    </div>
  );
}
