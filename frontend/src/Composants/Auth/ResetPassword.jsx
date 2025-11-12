import React, { useState} from "react";
import axios from "axios";
import { useSearchParams} from "react-router-dom";
import Layout from "../Layout";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token"); // ✅ Récupère bien le token
    const email = searchParams.get("email"); // ✅ Récupère bien l'email
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        password: "",
        password_confirmation: ""
});

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
};

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log("Données envoyées:", { email, token,...formData}); // 🔍 Vérifier les valeurs avant l'envoi

        try {
            const response = await axios.post("http://127.0.0.1:8000/api/reset-password", {
                email: email,
                token: token,
                password: formData.password,
                password_confirmation: formData.password_confirmation
});

            setMessage(response.data.message);
            // ✅ Attendre 2 secondes puis rediriger vers login
            setTimeout(() => {
                navigate("/login");
}, 2000);} catch (error) {
            console.log("Erreur complète:", error.response.data); // 🔍 Voir l’erreur Laravel
            setError("Erreur lors de la réinitialisation.");
}
};

    return (
        <Layout>
            <div className="container mt-5">
                <h2 className="text-center mb-4">🔑 Réinitialiser le mot de passe</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Nouveau mot de passe</label>
                        <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Confirmer mot de passe</label>
                        <input type="password" name="password_confirmation" className="form-control" value={formData.password_confirmation} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">💾 Réinitialiser</button>
                </form>
                {message && <div className="alert alert-success mt-3">{message}</div>}
                {error && <div className="alert alert-danger mt-3">{error}</div>}
            </div>
        </Layout>
);
};

export default ResetPassword;