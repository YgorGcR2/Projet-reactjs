import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulaire envoyé :', formData);
  };

  return (
    <div className="container py-5">

      {/* Titre */}
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-2">Contact</h2>
        <p className="text-muted">
          Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact.
        </p>
        <hr style={{ width: '500px', borderTop: '5px solid #0044ef', margin: '16px auto 0' }} />
      </div>

      {/* Card principale */}
      <div
        className="p-4 p-md-5"
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#fff',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        }}
      >
        <div className="row g-5">

          {/* ── Colonne gauche : Formulaire ── */}
          <div className="col-12 col-md-6">
            <h4 className="fw-bold mb-1">Formulaire de contact</h4>
            <hr style={{ borderTop: '5px solid #0d6efd', marginBottom: '24px' }} />

            <div onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="nom"
                  className="form-control"
                  placeholder="Votre nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Votre adresse email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="tel"
                  name="telephone"
                  className="form-control"
                  placeholder="Votre numéro de téléphone"
                  value={formData.telephone}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  name="sujet"
                  className="form-control"
                  placeholder="Sujet"
                  value={formData.sujet}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <textarea
                  name="message"
                  className="form-control"
                  placeholder="Votre message"
                  rows="10"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className="text-center">
                <button
                  type="button"
                  className="btn btn-primary px-4"
                  onClick={handleSubmit}
                >
                  Envoyer
                </button>
              </div>
            </div>
          </div>

          {/* ── Colonne droite : Coordonnées + Carte ── */}
          <div className="col-12 col-md-6">
            <h4 className="fw-bold mb-1">Mes coordonnées</h4>
            <hr style={{ borderTop: '5px solid #0d6efd', marginBottom: '24px' }} />

            {/* Infos */}
            <p className="fw-bold fs-5 mb-3">John Doe</p>

            <div className="d-flex align-items-center gap-2 mb-2">
              <i className="bi bi-building text-dark"></i>
              <span>40 rue Laure Diebold</span>
            </div>

            <div className="d-flex align-items-center gap-2 mb-2">
              <i className="bi bi-geo-alt text-dark"></i>
              <span>69009 Lyon, France</span>
            </div>

            <div className="d-flex align-items-center gap-2 mb-2">
              <i className="bi bi-telephone text-dark"></i>
              <span>10 20 30 40 50</span>
            </div>

            <div className="d-flex align-items-center gap-2 mb-4">
              <i className="bi bi-envelope text-dark"></i>
              <span>john.doe@gmail.com</span>
            </div>

            {/* Google Maps embed */}
            <div style={{ borderRadius: '6px', overflow: 'hidden', border: '1px solid #ddd' }}>
              <iframe
                title="Google Maps - John Doe"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.9!2d4.7956!3d45.7726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb4c0e1c1c1b%3A0x1!2s40+Rue+Laure+Diebold%2C+69009+Lyon!5e0!3m2!1sfr!2sfr!4v1"
                width="100%"
                height="340"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;