import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../Composants/Layout";
import { FaChartBar } from 'react-icons/fa';  

const AllUsersWithStats = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, statsRes] = await Promise.all([
          axios.get("http://127.0.0.1:8000/api/admin/users/all", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get("http://127.0.0.1:8000/api/admin/users/statistics", {
            headers: { Authorization: `Bearer ${token}` }
          }),
        ]);

        setUsers(userRes.data);
        setStats(statsRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Erreur API:", error);
      }
    };

    fetchData();
  }, []);

  

  if (loading) return <div className="alert alert-info text-center">Chargement...</div>;

  return (
    <Layout title="Statistiques">
      <div className="container mt-5">
        <h2 className="text-center mb-4"><FaChartBar size={30} color="green" />  Statistiques des touristes 
</h2>

        <h4>📊 Statistiques :</h4>
        <ul className="list-group mb-4">
          <li className="list-group-item">Total utilisateurs : {stats.total_utilisateurs}</li>
          <li className="list-group-item">Hommes : {stats.hommes_total}</li>
          <li className="list-group-item">Femmes : {stats.femmes_total}</li>
<br/>
<li className="list-group-item">Hommes entre 1-19 ans : {stats.hommes_0_19}</li>
          <li className="list-group-item">Hommes entre 20-40 ans : {stats.hommes_20_40}</li>
          <li className="list-group-item">Hommes entre 41-60 ans : {stats.hommes_41_60}</li>
          <li className="list-group-item">Hommes entre 61-80 ans : {stats.hommes_61_80}</li>
          <li className="list-group-item">Hommes entre 80 ans ou plus : {stats.hommes_80_140}</li>
<br/>
<li className="list-group-item">Femmes entre 1-19 ans : {stats.femmes_0_19}</li>
          <li className="list-group-item">Femmes entre 20-40 ans : {stats.femmes_20_40}</li>
          <li className="list-group-item">Femmes entre 41-60 ans : {stats.femmes_41_60}</li>
          <li className="list-group-item">Femmes entre 61-80 ans : {stats.femmes_61_80}</li>
          <li className="list-group-item">Femmes entre 80 ans ou plus : {stats.femmes_80_140}</li>

        </ul>
</div>
    </Layout>
  );
};

export default AllUsersWithStats;
