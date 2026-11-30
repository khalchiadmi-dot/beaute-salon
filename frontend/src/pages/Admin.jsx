import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Admin.css';

const API_URL = 'https://onrender.com';
const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_wotRW68sVe9sKmLjPXTiHA_Kc8tZokB';

export default function Admin() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [rdvs, setRdvs] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [titrePhoto, setTitrePhoto] = useState('');
  const [fichierPhoto, setFichierPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPhotosDirect = async () => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/photos?select=*&order=id.desc`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });
    if (res.ok) setPhotos(await res.json());
  };

  const fetchData = async (pwd) => {
    if (pwd !== 'asmae') {
      setError('Mot de passe administrateur incorrect.');
      return;
    }
    setAuthenticated(true);
    setError('');
    await fetchPhotosDirect();

    try {
      const resRdv = await fetch(`${API_URL}/api/admin/rendez-vous`, {
        headers: { 'x-admin-pass': pwd },
      });
      if (resRdv.ok) setRdvs(await resRdv.json());
    } catch {
      // Ignore si Render est en veille
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    fetchData(password);
  };

  const handleDeleteRdv = async (id) => {
    const res = await fetch(`${API_URL}/api/admin/rendez-vous/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-pass': password },
    });
    if (res.ok) setRdvs(rdvs.filter((item) => item.id !== id));
  };

  const handleUploadPhoto = async (e) => {
    e.preventDefault();
    if (!fichierPhoto) {
      alert('Veuillez choisir une image.');
      return;
    }
    setLoading(true);

    try {
      const ext = fichierPhoto.name.split('.').pop() || 'jpg';
      const uniqueName = `${Date.now()}.${ext}`;

      // 1. Envoi de l'image dans Supabase Storage
      const uploadRes = await fetch(`${SUPABASE_URL}/storage/v1/object/photos/${uniqueName}`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          'Content-Type': fichierPhoto.type || 'image/jpeg',
        },
        body: fichierPhoto,
      });

      if (!uploadRes.ok) {
        const errTxt = await uploadRes.text();
        alert(`Erreur Storage : ${errTxt}`);
        setLoading(false);
        return;
      }

      const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/photos/${uniqueName}`;

      // 2. Insertion directe dans la table "photos" de Supabase
      const insertRes = await fetch(`${SUPABASE_URL}/rest/v1/photos`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({ titre: titrePhoto, filename: publicUrl }),
      });

      if (!insertRes.ok) {
        const errDb = await insertRes.text();
        alert(`Erreur Base de données : ${errDb}`);
        setLoading(false);
        return;
      }

      const [nouvelle] = await insertRes.json();
      setPhotos([nouvelle, ...photos]);
      setTitrePhoto('');
      setFichierPhoto(null);
      e.target.reset();
    } catch (err) {
      alert(`Erreur réseau : ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePhoto = async (id) => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/photos?id=eq.${id}`, {
      method: 'DELETE',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });
    if (res.ok) setPhotos(photos.filter((p) => p.id !== id));
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <Link to="/">← Retour au site</Link>
        <h1>Espace Administration — Beaute Salon</h1>
      </header>

      {!authenticated ? (
        <form className="admin-login" onSubmit={handleLogin}>
          <h3>Connexion Gérante</h3>
          <input
            type="password"
            placeholder="Mot de passe admin"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">Accéder au tableau de bord</button>
          {error && <p className="admin-error">{error}</p>}
        </form>
      ) : (
        <div className="admin-sections">
          {/* Bloc 1 : Rendez-vous */}
          <div className="admin-dashboard">
            <div className="admin-bar">
              <h2>Demandes de rendez-vous ({rdvs.length})</h2>
              <button onClick={() => fetchData(password)} className="btn-primary">Actualiser</button>
            </div>

            {rdvs.length === 0 ? (
              <p className="empty-msg">Aucune demande de rendez-vous pour le moment.</p>
            ) : (
              <div className="rdv-table-wrap">
                <table className="rdv-table">
                  <thead>
                    <tr>
                      <th>Cliente</th>
                      <th>Téléphone</th>
                      <th>Prestation</th>
                      <th>Message</th>
                      <th>Date demande</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rdvs.map((r) => (
                      <tr key={r.id}>
                        <td><strong>{r.nom_complet}</strong></td>
                        <td><a href={`tel:${r.telephone}`}>{r.telephone}</a></td>
                        <td><span className="badge-srv">{r.prestation}</span></td>
                        <td>{r.message || '—'}</td>
                        <td>{new Date(r.created_at).toLocaleString('fr-FR')}</td>
                        <td>
                          <button onClick={() => handleDeleteRdv(r.id)} className="btn-delete">
                            Supprimer
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Bloc 2 : Galerie Photos */}
          <div className="admin-dashboard">
            <h2>Gérer la Galerie « Nos Réalisations » ({photos.length})</h2>
            <form className="photo-upload-form" onSubmit={handleUploadPhoto}>
              <input
                type="text"
                placeholder="Titre de la coiffure (ex: Lissage Brésilien)"
                value={titrePhoto}
                onChange={(e) => setTitrePhoto(e.target.value)}
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFichierPhoto(e.target.files[0])}
                required
              />
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Envoi en cours...' : 'Ajouter la photo'}
              </button>
            </form>

            <div className="admin-photos-grid">
              {photos.map((p) => (
                <div key={p.id} className="admin-photo-card">
                  <img
                    src={p.filename.startsWith('http') ? p.filename : `${API_URL}/uploads/${p.filename}`}
                    alt={p.titre}
                  />
                  <p><strong>{p.titre}</strong></p>
                  <button onClick={() => handleDeletePhoto(p.id)} className="btn-delete">
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
