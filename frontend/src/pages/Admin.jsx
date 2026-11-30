import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Admin.css';

const API_URL = 'https://beaute-salon.onrender.com';


export default function Admin() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [rdvs, setRdvs] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [titrePhoto, setTitrePhoto] = useState('');
  const [fichierPhoto, setFichierPhoto] = useState(null);
  const [error, setError] = useState('');

  const fetchData = async (pwd) => {
    const resRdv = await fetch(`${API_URL}/api/admin/rendez-vous`, {
      headers: { 'x-admin-pass': pwd },
    });
    if (resRdv.ok) {
      setRdvs(await resRdv.json());
      const resPhotos = await fetch(`${API_URL}/api/photos`);
      if (resPhotos.ok) setPhotos(await resPhotos.json());
      setAuthenticated(true);
      setError('');
    } else {
      setError('Mot de passe administrateur incorrect.');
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
    if (!fichierPhoto) return;
    const formData = new FormData();
    formData.append('titre', titrePhoto);
    formData.append('file', fichierPhoto);

    const res = await fetch(`${API_URL}/api/admin/photos`, {
      method: 'POST',
      headers: { 'x-admin-pass': password },
      body: formData,
    });
    if (res.ok) {
      const nouvelle = await res.json();
      setPhotos([nouvelle, ...photos]);
      setTitrePhoto('');
      setFichierPhoto(null);
      e.target.reset();
    }
  };

  const handleDeletePhoto = async (id) => {
    const res = await fetch(`${API_URL}/api/admin/photos/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-pass': password },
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
                placeholder="Titre de la coiffure (ex: Balayage Caramel)"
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
              <button type="submit" className="btn-primary">Ajouter la photo</button>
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
