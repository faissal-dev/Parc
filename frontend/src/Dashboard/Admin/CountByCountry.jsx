import React, { useState, useEffect} from "react";
import axios from "axios";
import Layout from "../../Composants/Layout";
import { GiWorld } from 'react-icons/gi';   // icône monde plus stylisée

const CountUser = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/admin/users/CountByCountry", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}`}
        })


        .then((response) => {
                console.log("Données reçues:", response.data); // ✅ Debugging
                setStats(response.data);
                setLoading(false);
        })
        .catch((error) => {
                console.error("Erreur API:", error.response);
                console.log("Réponse complète:", error.response); // ✅ Debugging avancé
                setError("Erreur lors du chargement des statistiques.");
                setLoading(false);
        });
    }, []);

  if (loading) return <div className="alert alert-info text-center">⏳ Chargement...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;

  return (
    <Layout title="Count By coutry Page">
    <div className="container mt-4">
      <h2 className="text-center mb-4"><GiWorld size={30} color="blue" /> touristes par pays</h2>
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Pays</th>
            <th>Nombre de touristes</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((stat, index) => (
            <tr key={index}>
              <td>{stat.country}</td>
              <td>{stat.total}</td>
            </tr>
))}
        </tbody>
      </table>
    </div>
    </Layout>
);
};

export default CountUser;
