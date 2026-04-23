function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5 className="fw-bold">John Doe</h5>
            <p className="small">
              40 rue Laure Diebold
              <br />
              69009 Lyon, France
              <br />
              10 20 30 40 50
              <br />
              john.doe@gmail.com
            </p>
            <div className="d-flex gap-2 ">
          <a href="#" className="text-secondary fs-5">
            <i className="bi bi-github"></i>
          </a>
          <a href="#" className="text-secondary fs-5">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="#" className="text-secondary fs-5">
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
          </div>
          <div className="col-md-4">
            <h5 className="fw-bold">Liens utiles</h5>
            <ul className="list-unstyled small">
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Me contacter
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Mentions légales
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5 className="fw-bold">Mes dernières réalisations</h5>
            <ul className="list-unstyled small">
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Fresh Food
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Restaurant Akira
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Espace bien-être
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  SEO
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Création d'une API
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
