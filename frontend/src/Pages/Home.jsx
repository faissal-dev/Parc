// Pages/Home.js
import React from 'react';
import Layout from '../Composants/Layout';
import "../Styles/Home.css";

const Home = () => {

  const richesses = [
    {
      category: "Animaux",
      items: [
        { name: "Cerf de l'Atlas", image: "/images/Cerf1.jpg" },
        { name: "Chacal doré", image: "/images/chacal.jpg" },
        { name: "Genette", image: "/images/genette.jpg" },

      ],
    },
    {
      category: "Oiseaux",
      items: [
        { name: "Aigle de Bonelli", image: "/images/aigle.jpg" },
        { name: "Geai des chênes", image: "/images/geai.jpg" },
        { name: "faucon", image: "/images/faucon.jpg" },

      ],
    },
    {
      category: "Flore",
      items: [
        { name: "Cèdre de l'Atlas", image: "/images/cedre.jpg" },
        { name: "Chêne-liège", image: "/images/chene.jpg" },
        { name: "Chêne vert", image: "/images/v.jpg" },

      ],
    },
  ];


  return (
    <Layout>
      <div className="marquee-container">
        <div className="marquee-text">
          Découvrez le Parc National de Tazzeka : un lieu magique où la nature
          sauvage, des paysages époustouflants et une atmosphère de sérénité se
          rencontrent. Profitez d'une expérience inoubliable et laissez-vous
          envoûter par la beauté de notre parc , Bonne visite à tous nos chers
          visiteurs !
        </div>
      </div>

      <h1 className="welcome-title">
  Bienvenue au Parc National de Tazekka
</h1>


<div
  id="carouselExample"
  className="carousel slide"
  data-bs-ride="carousel"
  style={{
    marginTop: "20px",
    width: "97%",
    marginLeft: "auto",
    marginRight: "auto",
    borderRadius: "16px",
    overflow: "hidden"
  }}
>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img
        src="/images/tazekka100.jpg"
        className="d-block w-100"
        alt="Bab Boudir"
        style={{ height: "500px", objectFit: "cover" }}
      />
    </div>
    <div className="carousel-item">
      <img
        src="/images/tazekka103.jpg"
        className="d-block w-100"
        alt="Friouato"
        style={{ height: "500px", objectFit: "cover" }}
      />
    </div>
    <div className="carousel-item">
      <img
        src="/images/tazekka107.jpg"
        className="d-block w-100"
        alt="Ras El Ma"
        style={{ height: "500px", objectFit: "cover" }}
      />
    </div>
    <div className="carousel-item">
      <img
        src="/images/11.jpg"
        className="d-block w-100"
        alt="Ras El Ma"
        style={{ height: "500px", objectFit: "cover" }}
      />
    </div>
        <div className="carousel-item">
      <img
        src="/images/tazekka104.jpg"
        className="d-block w-100"
        alt="Ras El Ma"
        style={{ height: "500px", objectFit: "cover" }}
      />
    </div>
  </div>

  {/* Navigation buttons */}
  <button
    className="carousel-control-prev"
    type="button"
    data-bs-target="#carouselExample"
    data-bs-slide="prev"
  >
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Précédent</span>
  </button>
  <button
    className="carousel-control-next"
    type="button"
    data-bs-target="#carouselExample"
    data-bs-slide="next"
  >
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Suivant</span>
  </button>
</div>


<div className="tazekka-container">
  <h3 className="tazekka-title">Découvrez le Parc National de Tazekka</h3>

  <div className="tazekka-content">
    <div className="tazekka-video-wrapper">
      <video
        src="/images/taza ya taza.mp4"
        controls
        className="tazekka-video"
      />
    </div>

    <p className="tazekka-text">
      Niché au cœur du Moyen Atlas, près de la ville historique de Taza, le Parc National de Tazekka est un véritable joyau naturel du Maroc.
      Créé en 1950, ce parc s’étend sur des milliers d’hectares et abrite une biodiversité exceptionnelle : forêts de cèdres majestueux,
      falaises vertigineuses, cascades secrètes et grottes mystérieuses. Le parc est un paradis pour les amoureux de la nature,
      les randonneurs, les photographes et tous ceux qui recherchent une connexion authentique avec l’environnement.
      que vous exploriez la grotte légendaire de Friouato, que vous vous détendiez à Ras El Ma ou que vous débutiez votre aventure à Bab Boudir,
      Tazekka vous promet une expérience inoubliable, entre paysages à couper le souffle et tranquillité absolue.
    </p>
  </div>
</div>




<div className="container my-5">
      <h2 className="text-center mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#265073" }}>
        Les Richesses du Parc National de Tazekka
      </h2>
      {richesses.map((section, index) => (
        <div key={index} className="mb-5">
          <h3 className="text-center mb-3 text-primary">{section.category}</h3>
          <div className="row justify-content-center">
            {section.items.map((item, idx) => (
              <div className="col-md-4 col-sm-6 mb-4 d-flex justify-content-center" key={idx}>
                <div className="card shadow" style={{ width: '100%', maxWidth: '300px', borderRadius: '15px' }}>
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ borderTopLeftRadius: '15px', borderTopRightRadius: '15px', height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">{item.name}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    <p style={{
  textAlign: 'center',
  fontSize: '1.3rem',
  marginTop: '40px',
  fontStyle: 'italic',
  color: '#2a6f7b',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
}}>
  Merci pour votre attention. Nous espérons vous accueillir très bientôt dans la splendeur naturelle du Parc National de Tazekka.
</p>


    </Layout>
  );
};

export default Home;
