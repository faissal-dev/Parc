import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      axios.get("http://127.0.0.1:8000/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null); 
      })
      .finally(() => setLoading(false)); 
    } else {
      setLoading(false); 
    }
  }, []); 

  const loginUser = (userData) => {
    localStorage.setItem("token", userData.token);
    localStorage.setItem("role", userData.user.role);
    setUser(userData.user); 
};

const logoutUser = () => {
  axios.post("http://127.0.0.1:8000/api/logout", {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}`}
})
.then(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      setUser(null);
      window.location.reload(); // Forcer la mise à jour de la page
})
.catch(error => console.error("Erreur lors du logout:", error.response?.data || error.message));
};
  return (
    <UserContext.Provider value={{ user, loginUser, logoutUser, loading }}>
      {children}
    </UserContext.Provider>
  );
};
