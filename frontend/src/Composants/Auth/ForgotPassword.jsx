import React, { useState} from "react";
import axios from "axios";
import Layout from "../Layout";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/forgot-password', {
        email: email
      });
      console.log("Données envoyées:", { email});
      setMessage(response.data.message); // ✅ Met à jour le message
} catch (err) {
      console.error("Erreur Axios:", err.response); // 🔎 Voir erreur API
      setError("Erreur lors de l'envoi du lien. Vérifiez votre email.");
}
};

  return (
    <Layout>
    <div className="container mt-5">
      <h2 className="text-center mb-4">🔑 Mot de passe oublié</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">📩 Envoyer le lien</button>
      </form>
      {message && <div className="alert alert-success mt-3">{message}</div>}
      {error && <div className="alert alert-danger mt-3">{error}</div>}
    </div>
    </Layout>
);
};

export default ForgotPassword;