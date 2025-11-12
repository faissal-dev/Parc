// src/Composants/Login.jsx
import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../Context/UserContext';
import { Form, Button } from 'react-bootstrap';
import Layout from '../Layout';
import "../../Styles/Login.css";

const Login = () => {
  const { loginUser } = useContext(UserContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);

      const response = await axios.post('http://127.0.0.1:8000/api/login', { email, password });

      // Appel à la fonction loginUser pour stocker les informations de l'utilisateur dans le context
      loginUser(response.data);

      // Redirection vers la page d'accueil après le login réussi (pour admin et user)
      navigate('/');
    } catch (err) {
      setError('Erreur de connexion. Veuillez vérifier vos identifiants.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title='Login page'>
    <div className="login-wrapper">
      <div className="login-container">
        <div className="image-container">
          <img
            src="/images/LALA.jpg"
            alt="Tazekka National Park"
            className="login-image"
          />
        </div>
        <div className="form-container">
          <h2>Se Connecter</h2>
          {error && <div className="alert alert-danger">{error}</div>}

          <Form onSubmit={handleLogin}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Entrez votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Mot de Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </Button>

            <div className="mt-3">
              <span>Vous n'avez pas un compte ?{" "}
                <a href="/register" className="link-register">s'inscrire</a>
              </span>
              <div> mot de pass oublié  ?{" "}
                <a href="/forgot-password" className="link-register">Mot de pass oublié ? </a>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </div>
    </Layout>
  );
};

export default Login;
