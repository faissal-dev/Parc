import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../../Composants/Layout";
import { FaUserShield } from 'react-icons/fa';


const AdminDetails = () => {
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdmin = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await axios.get("http://127.0.0.1:8000/api/admin/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });

        setAdmin(response.data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement du profil admin.");
      }
    };

    fetchAdmin();
  }, []);

  if (error) return <div className="alert alert-danger text-center">{error}</div>;
  if (!admin) return <div className="alert alert-info text-center">⏳ Chargement...</div>;

  return (
    <Layout title="Admin Profile">
      <div className="container mt-5">
        <h2 className="text-center mb-4"> <FaUserShield size={30} color="red" /> Détails du profil administrateur</h2>

        <h3><b>Bonjour :</b> {admin.first_name} {admin.last_name}</h3>
        <table className="table table-bordered table-hover shadow">
          <thead className="table-dark">
            <tr>
              <th>Champ</th>
              <th>Valeur</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nom</td>
              <td>{admin.last_name}</td>
            </tr>
            <tr>
              <td>Prénom</td>
              <td>{admin.first_name}</td>
            </tr>
            <tr>
              <td>Pays</td>
              <td>{admin.country}</td>
            </tr>
            <tr>
              <td>Téléphone</td>
              <td>{admin.phone}</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>{admin.email}</td>
            </tr>
            <tr>
              <td>Sexe</td>
              <td>{admin.sex === "male" ? "Homme" : admin.sex === "female" ? "Femme" : "Non spécifié"}</td>
            </tr>
            <tr>
              <td>Âge</td>
              <td>{admin.age} ans</td>
            </tr>
          </tbody>
        </table>

        <div className="text-center mt-4">
          <button className="btn btn-warning" onClick={() => navigate("/admin/profile")}>
            ✏️ Modifier
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDetails;
