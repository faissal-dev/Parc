import React from "react";
import Layout from "../Composants/Layout";

const Map = () => {
  return (
    <Layout title="Map">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
        backgroundColor: "#f5f5f5",
        padding: "20px",
      }}
    >
      <img
        src="images/map.png"
        alt="Carte de la région"
        style={{
          width: "50%", // ↓ Réduction ici
          maxWidth: "600px", // ↓ Limite maximale
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
        }}
      />
    </div>
    </Layout>
  );
};

export default Map;
