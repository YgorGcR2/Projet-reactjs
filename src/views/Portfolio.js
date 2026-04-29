import React from 'react';

import freshFood from '../assets/portfolio/fresh-food.jpg';
import restaurantAkira from '../assets/portfolio/restaurant-japonais.jpg';
import espaceBienEtre from '../assets/portfolio/espace-bien-etre.jpg'; 
import seo from '../assets/portfolio/seo.jpg';
import coder from '../assets/portfolio/coder.jpg';
import screens from '../assets/portfolio/screens.jpg';
import banner from '../assets/banner.jpg';

const projects = [
  {
    id: 1,
    image: freshFood,
    title: 'Fresh Food',
    description: 'Site de vente de produits frais en ligne',
    tech: 'Site réalisé avec PHP et MySQL',
    link: '#',
  },
  {
    id: 2,
    image: restaurantAkira,
    title: 'Restaurant Akira',
    description: 'Site de vente de produits frais en ligne',
    tech: 'Site réalisé avec WordPress',
    link: '#',
  },
  {
    id: 3,
    image: espaceBienEtre,
    title: 'Espace bien-être',
    description: 'Site de vente de produits frais en ligne',
    tech: 'Site réalisé avec LARAVEL',
    link: '#',
  },
  {
    id: 4,
    image: seo,
    title: 'SEO',
    description: "Améloration du référencement d'un site e-commerce",
    tech: 'Utilisation des outils SEO',
    link: '#',
  },
  {
    id: 5,
    image: coder,
    title: "Création d'une API",
    description: "Création d'une API RESTFULL publique",
    tech: 'PHP - SYMFONY',
    link: '#',
  },
  {
    id: 6,
    image: screens,
    title: "Maquette d'un site web",
    description: "Création du prototype d'un site",
    tech: 'Réalisé avec FIGMA',
    link: '#',
  },
];

function Portfolio() {
  return (
    <>
      {/* Banner */}
      <div
        style={{
          width: '100%',
          height: '200px',
          backgroundImage: `url(${banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Main content */}
      <div className="container py-5">

        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-2">Portfolio</h2>
          <p className="text-muted">Voici quelques-unes de mes réalisations.</p>
          <hr style={{ width: '80px', borderTop: '3px solid #0d6efd', margin: '16px auto 0' }} />
        </div>

        {/* Grid */}
        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-12 col-md-4" key={project.id}>
              <div
                className="card h-100 shadow-sm"
                style={{ border: '1px solid #ddd', borderRadius: '6px', overflow: 'hidden' }}
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />

                {/* Body */}
                <div className="card-body text-center">
                  <h5 className="fw-bold mb-1">{project.title}</h5>
                  <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                    {project.description}
                  </p>
                  <a
                    href={project.link}
                    className="btn btn-primary px-4"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Voir le site
                  </a>
                </div>

                {/* Footer */}
                <div
                  className="card-footer text-center text-muted"
                  style={{ fontSize: '0.85rem', backgroundColor: '#f8f9fa' }}
                >
                  {project.tech}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default Portfolio;