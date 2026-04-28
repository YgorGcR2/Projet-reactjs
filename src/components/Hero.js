import React, { useState } from 'react';
import heroBg from '../assets/hero-bg.jpg';

function GitHubModal({ onClose }) {
  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-lg modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-dark text-white border border-secondary">

          {/* Header */}
          <div className="modal-header border-secondary">
            <h5 className="modal-title">Mon profil GitHub</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>

          {/* Body */}
          <div className="modal-body">
            <div className="d-flex gap-4">

              {/* Avatar */}
              <div style={{ flexShrink: 0, width: '200px' }}>
                <img
                  src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                  alt="GitHub Avatar"
                  className="img-fluid rounded"
                  style={{ width: '200px', height: '200px', objectFit: 'cover' }}
                />
              </div>

              {/* Info */}
              <div className="flex-grow-1">

                <div className="d-flex align-items-center gap-2 py-2">
                  <i className="bi bi-person text-secondary fs-5"></i>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary"
                  >
                    John Doe
                  </a>
                </div>
                <hr className="border-secondary my-1" />

                <div className="d-flex align-items-center gap-2 py-2">
                  <i className="bi bi-geo-alt text-secondary fs-5"></i>
                  <span></span>
                </div>
                <hr className="border-secondary my-1" />

                <div className="d-flex align-items-start gap-2 py-2">
                  <i className="bi bi-journal-text text-secondary fs-5 mt-1"></i>
                  <span className="text-white-50" style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                    As we all know, John Doe's identity is unknown. I just wanted to contribute without being known.
                  </span>
                </div>
                <hr className="border-secondary my-1" />

                <div className="d-flex align-items-center gap-2 py-2">
                  <i className="bi bi-box-seam text-secondary fs-5"></i>
                  <span>Repositories : 1</span>
                </div>
                <hr className="border-secondary my-1" />

                <div className="d-flex align-items-center gap-2 py-2">
                  <i className="bi bi-people text-secondary fs-5"></i>
                  <span>Followers : 16</span>
                </div>
                <hr className="border-secondary my-1" />

                <div className="d-flex align-items-center gap-2 py-2">
                  <i className="bi bi-people text-secondary fs-5"></i>
                  <span>Following : 0</span>
                </div>

              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer border-secondary">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Fermer
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

function Hero() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        style={{
          width: '100%',
          minHeight: '520px',
          backgroundImage: `linear-gradient(rgba(10, 20, 50, 0.65), rgba(10, 20, 50, 0.65)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div className="text-center text-white">
          <h1 className="fw-bold" style={{ fontSize: '2.6rem', textDecoration: 'none' }}>
            Bonjour, je suis John Doe
          </h1>
          <h2 className="fw-bold" style={{ fontSize: '2rem', textDecoration: 'none' }}>
            Développeur web full stack
          </h2>
          <button
            className="btn btn-danger mt-3 px-4 py-2"
            onClick={() => setShowModal(true)}
          >
            En savoir plus
          </button>
        </div>
      </div>

      {showModal && <GitHubModal onClose={() => setShowModal(false)} />}
    </>
  );
}

export default Hero;