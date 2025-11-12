import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../../Composants/Layout";
import { FaPen } from "react-icons/fa";


const UserEditProfile = () => {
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
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await axios.get("http://127.0.0.1:8000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });

        setFormData(response.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement du profil.");
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.put("http://127.0.0.1:8000/api/user/profile/update", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage("Profil mis à jour avec succès!");
      setTimeout(() => {
        navigate("/dashboard/user");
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
    <Layout title="Edit profile">
      <div className="container mt-4">
        <h2 className="text-center mb-4"><FaPen size={30} color="orange" />   Modifier mon profil</h2>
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

          {/* Nouveau champ Sexe */}
          <div className="mb-3">
            <label className="form-label">Sexe</label>
            <select name="sex" className="form-select" value={formData.sex || ""} onChange={handleChange}>
              <option value="">-- Sélectionner --</option>
              <option value="male">Homme</option>
              <option value="female">Femme</option>
              <option value="other">Autre</option>
            </select>
          </div>

          {/* Nouveau champ Âge */}
          <div className="mb-3">
            <label className="form-label">Âge</label>
            <input type="number" name="age" className="form-control" value={formData.age || ""} onChange={handleChange} min="0" max="120" />
          </div>

          <button type="submit" className="btn btn-primary w-100">💾 Enregistrer</button>
          <br /><br />
        </form>
      </div>
    </Layout>
  );
};

export default UserEditProfile;
