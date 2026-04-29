import React, { useState } from 'react';

function MentionsLegales() {
  const [openSection, setOpenSection] = useState('editeur');

  const toggle = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const headerStyle = (section) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 20px',
    cursor: 'pointer',
    backgroundColor: openSection === section ? '#dbeafe' : '#fff',
    border: '1px solid #dee2e6',
    borderBottom: openSection === section ? 'none' : '1px solid #dee2e6',
    userSelect: 'none',
  });

  const bodyStyle = {
    padding: '24px 20px',
    border: '1px solid #dee2e6',
    borderTop: 'none',
  };

  return (
    <div className="container py-5">

      {/* Titre */}
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-2">Mentions légales</h2>
        <hr style={{ width: '200px', borderTop: '3px solid #0d6efd', margin: '16px auto 0' }} />
      </div>

      {/* Accordion */}
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* ── Éditeur du site ── */}
        <div className="mb-0">
          <div style={headerStyle('editeur')} onClick={() => toggle('editeur')}>
            <span>Editeur du site</span>
            <i className={`bi bi-chevron-${openSection === 'editeur' ? 'up' : 'down'}`}></i>
          </div>

          {openSection === 'editeur' && (
            <div style={bodyStyle}>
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

              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-envelope text-dark"></i>
                <span>john.doe@gmail.com</span>
              </div>
            </div>
          )}
        </div>

        {/* ── Hébergeur ── */}
        <div className="mb-0">
          <div style={headerStyle('hebergeur')} onClick={() => toggle('hebergeur')}>
            <span>Hébergeur</span>
            <i className={`bi bi-chevron-${openSection === 'hebergeur' ? 'up' : 'down'}`}></i>
          </div>

          {openSection === 'hebergeur' && (
            <div style={bodyStyle}>
              <p className="fw-bold fs-5 mb-2">alwaysdata</p>
              <p className="mb-2">91 Rue du Faubourg Saint-Honoré, 75008 Paris</p>
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-globe text-dark"></i>
                <a
                  href="https://www.alwaysdata.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary"
                >
                  www.alwaysdata.com
                </a>
              </div>
            </div>
          )}
        </div>

        {/* ── Crédits ── */}
        <div className="mb-0">
          <div style={headerStyle('credits')} onClick={() => toggle('credits')}>
            <span>Crédits</span>
            <i className={`bi bi-chevron-${openSection === 'credits' ? 'up' : 'down'}`}></i>
          </div>

          {openSection === 'credits' && (
            <div style={bodyStyle}>
              <h5 className="fw-bold mb-3">Crédits</h5>

              <p className="mb-3">
                Ce site a été réalisé par John Doe, étudiant au{' '}
                <a
                  href="https://www.centre-europeen-formation.fr"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary"
                >
                  Centre Européen de formation
                </a>
                .
              </p>

              <p className="mb-3 fst-italic">
                Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site{' '}
                <a
                  href="https://pixabay.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary"
                >
                  Pixabay
                </a>
              </p>

              <p className="fst-italic">
                La favicon de ce site a été fournie par{' '}
                <a
                  href="https://www.flaticon.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary"
                >
                  John doe Icons erstellt von Freepik - Flaticon
                </a>
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default MentionsLegales;