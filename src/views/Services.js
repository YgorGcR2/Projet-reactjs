import bnImage from "../assets/banner.jpg";

function Services() {
  const services = [
    {
      icon: 'bi bi-pencil',
      title: "UX Design",
      description:
        "L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles, logiciels, objets connectés, etc.) en plaçant l'utilisateur au centre des préoccupations. L'objectif est de rendre l'expérience utilisateur la plus fluide et agréable possible.",
    },
    {
      icon: "bi bi-code-slash",
      title: "Développement web",
      description:
        "Le développement de sites web consiste à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Bootstrap, React, Angular, etc.).",
    },
    {
      icon: "bi bi-search",
      title: "Référencement",
      description:
        "Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, etc.). L'objectif est d'attirer un maximum de visiteurs qualifiés sur le site.",
    },
  ];

  return (
    <div>
      {/* Banner */}
      <img
        src={bnImage}
        alt="banner"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
        }}
      />
      {/* Titre */}
      <div className="text-center my-5">
        <h2 className="fw-bold">Mon offre de services</h2>
        <p className="text-muted">
          Voici les prestations sur lesquelles je peux intervenir
        </p>
        <hr
          style={{
            borderTop: "3px solid blue",
            width: "500px",
            margin: "0 auto",
          }}
        />
      </div>

      {/* Cards */}
      <div className="container mb-5">
        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-4" key={service.title}>
              <div className="card h-100 text-center p-4 border">
                <i className={`${service.icon} fs-1 text-primary`}></i>
                <h5 className="fw-bold mt-3">{service.title}</h5>
                <p className="text-muted mt-2">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
