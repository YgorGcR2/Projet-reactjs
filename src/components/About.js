import profilImg from '../assets/john-doe-about.jpg';

function About() {
  const skills = [
    { name: 'HTML5', percent: 90, color: 'danger' },
    { name: 'CSS3', percent: 80, color: 'info' },
    { name: 'JAVASCRIPT', percent: 70, color: 'warning' },
    { name: 'PHP', percent: 60, color: 'success' },
    { name: 'REACT', percent: 50, color: 'primary' },
  ];

  return (
    <div className="container my-5 p-4 shadow rounded">
      <div className="row">
        {/* A propos */}
        <div className="col-md-6 border-end">
          <h4 className="fw-bold">A propos</h4>
          <hr style={{ borderTop: '3px solid blue', width: '100%' }} />
          <img
            src={profilImg}
            alt="profil"
            className="img-fluid rounded mb-3"
          />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempore perferendis nostrum.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempore perferendis nostrum.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempore perferendis nostrum.</p>
        </div>

        {/* Compétences */}
        <div className="col-md-6 ps-4">
          <h4 className="fw-bold">Mes compétences</h4>
          <hr style={{ borderTop: '3px solid blue', width: '100%' }} />
          {skills.map((skill) => (
            <div key={skill.name} className="mb-3">
              <p className="mb-1 fw-semibold">{skill.name} {skill.percent}%</p>
              <div className="progress">
                <div
                  className={`progress-bar bg-${skill.color}`}
                  style={{ width: `${skill.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;