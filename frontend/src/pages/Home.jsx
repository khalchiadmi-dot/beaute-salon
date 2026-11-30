import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const API_URL = 'https://beaute-salon.onrender.com';
const SUPABASE_URL = 'https://jnrsmybwwxfefkswxrvk.supabase.co';

const SUPABASE_KEY = 'sb_publishable_wotRW68sVe9sKmLjPXTiHA_Kc8tZokB';

export default function Home() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch(`${SUPABASE_URL}/rest/v1/photos?select=*&order=id.desc`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setPhotos(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="home-page">
      {/* 1. Navigation */}
      <header className="home-nav">
        <Link to="/" className="brand">
          <img src="/logo-salon.png" alt="Logo Beaute Salon" className="nav-logo" />
        </Link>
        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/a-propos">À propos</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <Link to="/contact" className="btn-primary">Prendre RDV</Link>
      </header>

      {/* 2. Hero */}
      <section className="home-hero">
        <h1>L'Art de Sublimer Votre Chevelure</h1>
        <p>Coupes sur-mesure, balayages lumineux et soins profonds au cœur de Rabat Hassan.</p>
        <Link to="/services" className="btn-primary">Découvrir nos prestations</Link>
      </section>

      {/* 3. Chiffres clés */}
      <section className="home-stats">
        <div><strong>+10 ans</strong><span>d'expertise</span></div>
        <div><strong>100%</strong><span>diagnostic personnalisé</span></div>
        <div><strong>4.9 / 5</strong><span>avis clientes</span></div>
      </section>

      {/* 4. Aperçu À propos */}
      <section className="home-about">
        <h2>Un Studio Pensé Pour Vous</h2>
        <p>Un espace chaleureux au 31 Rue Mourabitine où chaque coiffure est adaptée à la morphologie de votre visage.</p>
        <Link to="/a-propos" className="link-arrow">Notre histoire →</Link>
      </section>

      {/* 5. Services phares */}
      <section className="home-services">
        <h2>Nos Services Phares</h2>
        <div className="grid-3">
          <div className="card">
            <h3>Coupe & Coiffage</h3>
            <p>Diagnostic et coupe sur-mesure.</p>
            <Link to="/services/coupe-coiffage">Détails →</Link>
          </div>
          <div className="card">
            <h3>Balayage & Couleur</h3>
            <p>Reflets naturels et brillance.</p>
            <Link to="/services/balayage-couleur">Détails →</Link>
          </div>
          <div className="card">
            <h3>Soin Profond</h3>
            <p>Hydratation et réparation intense.</p>
            <Link to="/services/soin-profond">Détails →</Link>
          </div>
        </div>
      </section>

      {/* 6. Galerie / Lookbook dynamique */}
      <section className="home-gallery">
        <h2>Nos Réalisations</h2>
        {photos.length > 0 ? (
          <div className="grid-4">
            {photos.map((p) => (
              <div key={p.id} className="look-card">
                <img
                  src={p.filename.startsWith('http') ? p.filename : `${API_URL}/uploads/${p.filename}`}
                  alt={p.titre}
                />
                <span>{p.titre}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid-4">
            <div className="photo-box">Look 1</div>
            <div className="photo-box">Look 2</div>
            <div className="photo-box">Look 3</div>
            <div className="photo-box">Look 4</div>
          </div>
        )}
      </section>

      {/* 7. Diagnostic offert */}
      <section className="home-diagnostic">
        <h2>Diagnostic Visagiste Offert</h2>
        <p>Avant chaque prestation, nous analysons la nature de vos cheveux pour un résultat idéal.</p>
      </section>

      {/* 8. Équipe aperçu */}
      <section className="home-team">
        <h2>Nos Stylistes</h2>
        <div className="grid-3">
          <div className="card"><h4>Salma</h4><p>Directrice Artistique & Visagiste</p></div>
          <div className="card"><h4>Inès</h4><p>Spécialiste Coloration & Balayage</p></div>
          <div className="card"><h4>Nadia</h4><p>Experte Soins & Chignons</p></div>
        </div>
      </section>

      {/* 9. Témoignages */}
      <section className="home-reviews">
        <h2>Ce Que Disent Nos Clientes</h2>
        <div className="grid-3">
          <blockquote>« Accueil magnifique et balayage ultra naturel ! » — Sarah</blockquote>
          <blockquote>« Enfin un salon qui écoute vraiment ce qu'on demande. » — Leila</blockquote>
          <blockquote>« Le soin profond a sauvé mes cheveux, je recommande. » — Meriem</blockquote>
        </div>
      </section>

      {/* 10. Marques partenaires */}
      <section className="home-brands">
        <span>Kérastase</span> • <span>L'Oréal Professionnel</span> • <span>Olaplex</span> • <span>Davines</span>
      </section>

      {/* 11. Appel à l'action final */}
      <section className="home-cta">
        <h2>Prête pour votre transformation ?</h2>
        <div className="cta-buttons">
          <Link to="/contact" className="btn-primary">Réserver votre créneau</Link>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="home-footer">
        <img src="/logo-salon.png" alt="Logo Beaute Salon" className="footer-logo" />
        <div>
          <p><strong>Beaute Salon</strong> — 31 Rue Mourabitine, Quartier Hassan, 10020 Rabat</p>
          <p>© 2026 Beaute Salon — Tous droits réservés</p>
        </div>
        <div className="footer-links">
          <Link to="/services">Services</Link>
          <Link to="/a-propos">À propos</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
