import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

const API_URL = 'https://beaute-salon.onrender.com';

export default function Contact() {
  const [formData, setFormData] = useState({
    nom_complet: '',
    telephone: '',
    prestation: 'Coupe & Coiffage',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(API_URL + '/api/rendez-vous', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch {
      // Continue même si l'API met un instant à répondre
    }

    setSent(true);

    const texte =
      'Bonjour Beaute Salon, je souhaite prendre rendez-vous :\n' +
      '• Nom : ' + formData.nom_complet + '\n' +
      '• Téléphone : ' + formData.telephone + '\n' +
      '• Prestation : ' + formData.prestation + '\n' +
      '• Message : ' + (formData.message || 'Aucun');

    window.open('https://wa.me' + encodeURIComponent(texte), '_blank');
  };

  return (
    <div className="contact-page">
      <header className="contact-header">
        <Link to="/">← Retour à l'accueil</Link>
        <h1>Contact & Rendez-vous</h1>
        <p>31 Rue Mourabitine, Quartier Hassan, 10020 Rabat</p>
      </header>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-card">
            <h3>Nos Coordonnées</h3>
            <p><strong>Adresse :</strong> 31 Rue Mourabitine, Quartier Hassan, Rabat</p>
            <p><strong>Téléphone :</strong> +212 6 41 14 98 99</p>
            <a
              href={'https://wa.me' + encodeURIComponent('Bonjour Beaute Salon, je souhaiterais un renseignement.')}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
              style={{ marginTop: '1rem' }}
            >
              Écrire sur WhatsApp
            </a>
          </div>

          <div className="info-card">
            <h3>Horaires d'ouverture</h3>
            <ul className="hours-list">
              <li><span>Mardi – Samedi</span><strong>09h30 – 20h00</strong></li>
              <li><span>Dimanche</span><strong>10h00 – 18h00</strong></li>
              <li><span>Lundi</span><strong>Fermé</strong></li>
            </ul>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Réserver un créneau</h3>
          <input
            type="text"
            placeholder="Votre nom complet"
            value={formData.nom_complet}
            onChange={(e) => setFormData({ ...formData, nom_complet: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Votre téléphone (ex: 06...)"
            value={formData.telephone}
            onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
            required
          />
          <select
            value={formData.prestation}
            onChange={(e) => setFormData({ ...formData, prestation: e.target.value })}
          >
            <option value="Coupe & Coiffage">Coupe & Coiffage</option>
            <option value="Balayage & Couleur">Balayage & Couleur</option>
            <option value="Lissage Brésilien">Lissage Brésilien</option>
            <option value="Soin Profond">Soin Profond</option>
            <option value="Chignon & Événementiel">Chignon & Événementiel</option>
          </select>
          <textarea
            rows="4"
            placeholder="Date souhaitée ou précisions..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
          <button type="submit" className="btn-primary">
            Confirmer & Envoyer sur WhatsApp
          </button>
          {sent && (
            <p className="success-msg">
              Demande enregistrée ! WhatsApp s'ouvre pour envoyer votre message.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
