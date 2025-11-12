import React, { useState, useEffect} from "react";
import { useParams, useNavigate} from "react-router-dom";
import axios from "axios";
import Layout from "../../Composants/Layout";

const EditForm = () => {
  const { id} = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    country: "",
    phone: ""
});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}`},
})
.then((response) => {
        setUser(response.data);
        setLoading(false);
})
.catch((error) => {
        console.error("Erreur API:", error.response?.data || error.message);
        setError("Erreur lors du chargement des données.");
        setLoading(false);
});
}, [id]);

const handleSave = () => {
    console.log("Données envoyées:", user); // ✅ Vérification avant PUT
    setSubmitting(true);

    axios.put(`http://127.0.0.1:8000/api/admin/users/${id}`, user, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
},
})
.then((response) => {
        console.log("Modification réussie:", response.data);
        navigate("/admin/users");
})
.catch((error) => {
        console.error("Erreur API:", error.response?.data || error.message);
        setError("Erreur lors de la mise à jour.");
})
.finally(() => {
        setSubmitting(false);
});
};

  const handleChange = (e) => {
    setUser({...user, [e.target.name]: e.target.value});
};

  if (loading) {
    return <div className="alert alert-info text-center">⏳ Chargement...</div>;
}

  return (
    <Layout title="Edit page">
    <div className="container mt-4">
      <h2 className="text-center mb-4">Modifier l'utilisateur</h2>
      {error && <div className="alert alert-danger text-center">{error}</div>}
      <form className="p-4 shadow bg-light rounded">
        <div className="mb-3">
          <label className="form-label">Prénom</label>
          <input type="text" name="first_name" value={user.first_name} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input type="text" name="last_name" value={user.last_name} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" name="email" value={user.email} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Pays</label>
          <input type="text" name="country" value={user.country} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Téléphone</label>
          <input type="text" name="phone" value={user.phone} onChange={handleChange} className="form-control" />
        </div>
        <button type="button" className="btn btn-primary w-100" onClick={handleSave} disabled={submitting}>
          {submitting? "⏳ Enregistrement...": "✅ Enregistrer"}
        </button>
      </form>
    </div>
    </Layout>
);
};

export default EditForm;