import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound-page">
      <img src="/logo-salon.png" alt="Logo Salon" className="notfound-logo" />
      <h1>404</h1>
      <h2>Oups, cette mèche est introuvable !</h2>
      <p>La page que vous recherchez a été déplacée ou n'existe plus.</p>
      <div className="notfound-actions">
        <Link to="/" className="btn-primary">Retour à l'accueil</Link>
        <Link to="/services" className="btn-secondary">Voir nos services</Link>
      </div>
    </div>
  );
}
