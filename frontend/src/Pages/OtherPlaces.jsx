import React from "react";
import "../Styles/OtherPlaces.css"; // Assure-toi que le chemin est correct
import Layout from "../Composants/Layout";

const OtherPlaces = () => {
  return (
    <Layout title="Other places">
    <div className="other-places-container">
      <div className="place-section">
        <div className="place-image">
        <h2>Bab Boudir</h2>
          <img src="/images/babBoudir.jpg" alt="Bab Boudir" />
        </div>
        <div className="place-text">
          <p>
          Située à l’entrée du Parc National de Tazekka, Bab Boudir est un charmant village de montagne niché au cœur du Moyen Atlas, à environ 30 km de la ville de Taza. Perchée à plus de 1 200 mètres d’altitude, cette petite bourgade séduit par son climat frais, son air pur et ses paysages forestiers à perte de vue.

Entourée de forêts de cèdres centenaires, Bab Boudir est une escale idéale pour les amateurs de randonnées, de pique-niques en pleine nature ou tout simplement pour ceux qui recherchent la sérénité loin des grandes villes.

Grâce à ses sentiers balisés, sa proximité avec la faune locale et l’accueil chaleureux de ses habitants, Bab Boudir est la porte d’entrée parfaite vers l’évasion naturelle au Maroc. C’est également un excellent point de départ pour visiter les autres merveilles de la région, telles que la grotte de Friouato ou Ras El Ma.
          </p>
        </div>
      </div>

      <div className="place-section reverse">
        <div className="place-image">
        <h2>Grotte Friouato</h2>
          <img src="/images/Morocco_tazekka_friouato_.jpg" alt="Grotte Friouato" />
        </div>
        <div className="place-text">
          <p>
          À quelques kilomètres de Bab Boudir s’ouvre la Grotte de Friouato, la plus longue grotte explorée du Maroc, s’étendant sur plus de 3 kilomètres de galeries souterraines.

Véritable joyau géologique, cette cavité impressionne par ses stalactites, stalagmites, colonnes naturelles et ses formations rocheuses millénaires sculptées par le temps. Descendre dans la grotte, c’est pénétrer un monde mystérieux, fascinant et silencieux, où l’humain prend conscience de la puissance de la nature.

Équipée de guides locaux et d’escaliers pour les visiteurs, la grotte de Friouato est un site incontournable pour les amateurs de spéléologie, d’aventure, ou simplement de découvertes scientifiques. Son exploration est une expérience inoubliable, unique au Maroc.
          </p>
        </div>
      </div>

      <div className="place-section">
        <div className="place-image">
        <h2>Rass ElMA</h2>
          <img src="/images/rass.jpg" alt="Ras El Ma" />
        </div>
        <div className="place-text">
          <p>
            Enfin, Ras El Ma, littéralement “la tête de l’eau”, est une source
            naturelle emblématique qui alimente toute la région en eau pure.
            Entourée d’une végétation luxuriante, cette oasis de fraîcheur est
            le refuge idéal lors des chaudes journées d’été. C’est un lieu de
            détente prisé par les familles, où l’on peut pique-niquer au bord de
            l’eau, écouter le chant des oiseaux et se reconnecter à la nature.
          </p>
        </div>
      </div>

      <h3 className="place-title">Pourquoi visiter Taza ?</h3>
      <p className="place-text" style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
      Taza, souvent oubliée des circuits touristiques classiques, est pourtant un trésor caché du Maroc, où les paysages naturels se mêlent à l’histoire et à l’authenticité. Que vous soyez randonneur, explorateur ou simple curieux, Bab Boudir, Friouato et Ras El Ma vous attendent pour une immersion totale dans la beauté du Moyen Atlas.

      </p>
    </div>
    </Layout>
  );
};

export default OtherPlaces;
