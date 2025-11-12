import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Layout from "../../Composants/Layout";
import { FaUser } from 'react-icons/fa';

const UserDetails = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await axios.get("http://127.0.0.1:8000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });

        setUser(response.data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement du profil.");
      }
    };

    fetchUser();
  }, []);

  if (error) return <div className="alert alert-danger text-center">{error}</div>;
  if (!user) return <div className="alert alert-info text-center">⏳ Chargement...</div>;

  return (
    <Layout title="User Profile">
      <div className="container mt-5">
        <h2 className="text-center mb-4"> <FaUser size={25} color="blue" />  Détails du profil</h2>
        <h3>Bienvenue : <b><mark>{user.first_name} {user.last_name}</mark></b> dans ton Profile</h3>
        <br />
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
              <td>{user.last_name}</td>
            </tr>
            <tr>
              <td>Prénom</td>
              <td>{user.first_name}</td>
            </tr>
            <tr>
              <td>Pays</td>
              <td>{user.country}</td>
            </tr>
            <tr>
              <td>Téléphone</td>
              <td>{user.phone}</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>{user.email}</td>
            </tr>
            <tr>
              <td>Sexe</td>
              <td>{user.sex === "male" ? "Homme" : user.sex === "female" ? "Femme" : "Autre / Non défini"}</td>
            </tr>
            <tr>
              <td>Âge</td>
              <td>{user.age ? user.age + " ans" : "Non renseigné"}</td>
            </tr>
          </tbody>
        </table>

        <div className="text-center mt-4">
          <button className="btn btn-warning" onClick={() => navigate("/edit-profile")}>
            ✏️ Modifier
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default UserDetails;
