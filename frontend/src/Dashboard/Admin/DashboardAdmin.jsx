import { useEffect, useState} from "react";
import axios from "axios";
import { useNavigate} from "react-router-dom";
import AdminMenu from "./AdminMenu";
import Layout from "../../Composants/Layout";

const DashboardAdmin = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
      axios.get("http://127.0.0.1:8000/api/user", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}`},
  })
  .then((response) => {
          console.log("Données utilisateur:", response.data); // Debugging
  
          if (response.data.role!== 1) {
              navigate("/login"); // Si ce n’est pas un admin, rediriger vers login
  } else {
              setUser(response.data);
  }
  })
  .catch((error) => {
          console.error("Erreur API:", error.response?.data || error.message);
          navigate("/login");
  });
  }, []);

    if (!user) return <p>Chargement...</p>;

    return (
        <Layout title="Admin dashboard">
            <div className="container mt-4">
                <AdminMenu />
            </div>
        </Layout>
);
};

export default DashboardAdmin;