import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const MAP_SRC =
  'https://www.openstreetmap' +
  '.org/export/embed.html?bbox=-6.8350%2C34.0145%2C-6.8210%2C34.0235&layer=mapnik&marker=34.0190%2C-6.8280';

export default function Contact() {
  const [form, setForm] = useState({
    nom_complet: '',
    telephone: '',
    prestation: 'Coupe & Brushing Sur-Mesure',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/rendez-vous`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setSent(true);
      setForm({ nom_complet: '', telephone: '', prestation: 'Coupe & Brushing Sur-Mesure', message: '' });
    }
  };

  return (
    <div className="contact-page">
      <header className="contact-header">
        <Link to="/">← Accueil</Link>
        <h1>Contact & Rendez-vous</h1>
        <p>Beaute Salon — Au cœur du quartier Hassan à Rabat</p>
      </header>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-card">
            <h3>Adresse & Téléphone</h3>
            <p><strong>Beaute Salon</strong></p>
            <p>31 Rue Mourabitine, Quartier Hassan</p>
            <p>10020 Rabat, Maroc</p>
            <p>Tél / WhatsApp : <strong>+212 6 00 00 00 00</strong></p>
            <p>Email : contact@beautesalon-rabat.ma</p>
          </div>

          <div className="info-card">
            <h3>Horaires d'ouverture</h3>
            <ul className="hours-list">
              <li><span>Mardi - Samedi :</span> <strong>09h30 - 19h30</strong></li>
              <li><span>Dimanche - Lundi :</span> <strong>Fermé</strong></li>
            </ul>
          </div>

          <div className="map-box">
            <iframe
              title="Plan d'accès Beaute Salon - 31 Rue Mourabitine, Hassan, Rabat"
              src={MAP_SRC}
              width="100%"
              height="240"
              style={{ border: 0, borderRadius: '8px', display: 'block' }}
              loading="lazy"
            ></iframe>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Prendre rendez-vous</h3>
          <input
            type="text"
            placeholder="Votre nom complet"
            value={form.nom_complet}
            onChange={(e) => setForm({ ...form, nom_complet: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Votre numéro de téléphone (ex. 06...)"
            value={form.telephone}
            onChange={(e) => setForm({ ...form, telephone: e.target.value })}
            required
          />
          <select
            value={form.prestation}
            onChange={(e) => setForm({ ...form, prestation: e.target.value })}
          >
            <option>Coupe & Brushing Sur-Mesure</option>
            <option>Balayage Lumière & Gloss</option>
            <option>Rituel Réparation Profonde</option>
            <option>Chignon & Coiffure Mariée</option>
          </select>
          <textarea
            rows="4"
            placeholder="Précisez la date souhaitée ou la longueur de vos cheveux..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          ></textarea>
          <button type="submit" className="btn-primary">Confirmer la demande</button>
          {sent && <p className="success-msg">Merci ! Votre demande chez Beaute Salon est enregistrée.</p>}
        </form>
      </div>
    </div>
  );
}
