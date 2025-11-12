import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../Composants/Layout";

const AllUsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/admin/users/all", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      })
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des utilisateurs:", error);
        setError("Impossible de charger les utilisateurs.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="alert alert-info text-center">⏳ Chargement...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;

  return (
    <Layout title="All Touristes">
      <div className="container mt-4">
        <h2 className="text-center mb-4">👥 Liste des touristes</h2>
        <table className="table table-bordered table-hover shadow">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Sexe</th>
              <th>Âge</th>
              <th>Pays</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.last_name}</td>
                <td>{user.first_name}</td>
                <td>{user.sex === "male" ? "Homme" : user.sex === "female" ? "Femme" : "Autre"}</td>
                <td>{user.age ? user.age + " ans" : "N/A"}</td>
                <td>{user.country}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default AllUsersList;
