import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../../Composants/Layout";
import { FaPen } from "react-icons/fa";

const AdminProfile = () => {
  const [admin, setAdmin] = useState(null);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    country: "",
    sex: "",
    age: ""
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/admin/profile", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((response) => {
        setAdmin(response.data);
        setFormData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur API:", error.response?.data || error.message);
        setError("Impossible de charger le profil.");
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const response = await axios.put(
        "http://127.0.0.1:8000/api/admin/profile/update",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setAdmin(response.data.admin);
      setMessage("Profil mis à jour avec succès!");

      setTimeout(() => {
        navigate("/admin/details");
      }, 2000);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la mise à jour du profil.");
    }
  };

  if (loading) return <div className="alert alert-info text-center">⏳ Chargement...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;
  if (message) return <div className="alert alert-success text-center">{message}</div>;

  return (
    <Layout title="Edit page">
      <div className="container mt-4">
        <h2 className="text-center mb-4"><FaPen size={30} color="orange" /> Modifier mes informations</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Prénom</label>
            <input type="text" name="first_name" className="form-control" value={formData.first_name || ""} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Nom</label>
            <input type="text" name="last_name" className="form-control" value={formData.last_name || ""} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" name="email" className="form-control" value={formData.email || ""} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Téléphone</label>
            <input type="text" name="phone" className="form-control" value={formData.phone || ""} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Pays</label>
            <input type="text" name="country" className="form-control" value={formData.country || ""} onChange={handleChange} />
          </div>

          {/* 👇 Nouveau champ Sexe */}
          <div className="mb-3">
            <label className="form-label">Sexe</label>
            <select name="sex" value={formData.sex || ""} onChange={handleChange} className="form-select">
              <option value="">-- Sélectionner --</option>
              <option value="male">Homme</option>
              <option value="female">Femme</option>
            </select>
          </div>

          {/* 👇 Nouveau champ Âge */}
          <div className="mb-3">
            <label className="form-label">Âge</label>
            <input type="number" name="age" className="form-control" value={formData.age || ""} onChange={handleChange} min="0" max="120" />
          </div>

          <button type="submit" className="btn btn-primary w-100">💾 Mettre à jour</button>
          <br /><br />
        </form>
      </div>
    </Layout>
  );
};

export default AdminProfile;
