import bgImage from '../assets/hero-bg.jpg';

function Hero() {
  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div >
        <h1 className="text-white fw-bold display-4">Bonjour, je suis John Doe</h1>
        <h2 className="text-white fw-bold">Développeur web full stack</h2>
        <button className="btn btn-danger mt-3 px-4">En savoir plus</button>
      </div>
    </div>
  );
}

export default Hero;