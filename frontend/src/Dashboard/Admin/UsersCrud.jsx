import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../../Composants/Layout";
import { useNavigate } from "react-router-dom";
import { FaUsers } from 'react-icons/fa';

const UsersCRUD = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchEmail, setSearchEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/admin/users", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setUsers(response.data);
        setFilteredUsers(response.data);
      } catch (err) {
        setError("Erreur lors du chargement des utilisateurs.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSearch = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    setSearchEmail(searchTerm);

    const filtered = users.filter((user) =>
      user.email.toLowerCase().includes(searchTerm)
    );
    setFilteredUsers(filtered);
  };

  const handleDelete = (userId) => {
    const confirmation = window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur?");
    if (!confirmation) return;

    axios
      .delete(`http://127.0.0.1:8000/api/admin/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(() => {
        const updatedUsers = users.filter((user) => user.id !== userId);
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
      })
      .catch((error) => {
        console.error("Erreur suppression:", error.response?.data || error.message);
        setError("Erreur lors de la suppression de l'utilisateur.");
      });
  };

  return (
    <Layout title="Gestion des touristes">
      <div className="container mt-4">
        <h2 className="text-center"> <FaUsers size={30} color="" /> Gestion des Touristes</h2>
        <button className="btn btn-primary mb-3" onClick={() => setShowModal(true)}>
          🔎 Rechercher un utilisateur
        </button>

        {loading && <div className="alert alert-info">Chargement...</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {filteredUsers.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Prénom</th>
                  <th>Nom</th>
                  <th>Email</th>
                  <th>Pays</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.first_name}</td>
                    <td>{user.last_name}</td>
                    <td>{user.email}</td>
                    <td>{user.country}</td>
                    <td>{user.phone}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => navigate(`/admin/edit-user/${user.id}`)}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(user.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          !loading && <div className="alert alert-warning">Aucun utilisateur disponible.</div>
        )}

        {/* ✅ Modal de recherche */}
        {showModal && (
          <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">🔎 Rechercher un utilisateur</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Entrez l'email de l'utilisateur..."
                    value={searchEmail}
                    onChange={handleSearch}
                  />
                  {filteredUsers.length > 0 ? (
                    <ul className="list-group">
                      {filteredUsers.map((user) => (
                        <li key={user.id} className="list-group-item">
                          {user.email} - {user.first_name} {user.last_name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-danger">Aucun utilisateur trouvé avec cet email.</p>
                  )}
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default UsersCRUD;
