import  { useEffect, useState } from 'react';
import axios from "axios";
import toast from "react-hot-toast";
import Layout from '../Layout';
import { Link } from "react-router-dom";
import { Form, Button } from "react-bootstrap";
import "../../Styles/Register.css";

const Register = () => {
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [country, setCountry] = useState("");
  const [countries, setCountries] = useState([]);
  const [phone, setPhone] = useState("");
  const [sex, setSex] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get("https://restcountries.com/v3.1/all?fields=name");
        const countryList = response.data
          .map((country) => country.name.common)
          .sort((a, b) => a.localeCompare(b));
        setCountries(countryList);
      } catch (error) {
        console.error("Erreur lors de la récupération des pays:", error);
      }
    };
    fetchCountries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/register", {
        first_name,
        last_name,
        country,
        phone,
        sex,
        age,
        email,
        password,
      }, {
        headers: { Accept: "application/json" },
      });

      toast.success("Registered Successfully");
      setSuccess("Registration successful");
      setFirstName(""); setLastName(""); setCountry(""); setPhone(""); setSex(""); setAge(""); setEmail(""); setPassword("");
    } catch (err) {
      if (err.response && err.response.data) {
        const errorData = err.response.data;
        if (errorData.errors && errorData.errors.email) {
          setError(errorData.errors.email[0]);
        } else if (errorData.message) {
          setError(errorData.message);
        } else    {
          setError("Registration failed, try again!");
        }
      } else {
        setError("Something went wrong!");
      }
      toast.error("Error while registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title='Register page'>
      <div className="register-wrapper">
        <div className="register-container">
          <div className="image-container">
            <img src="/images/LALA.jpg" alt="Tazekka National Park" className="register-image" />
          </div>
          <div className="form-container">
            <h2>Inscription</h2>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <Form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <Form.Group className="mb-3">
                    <Form.Label>Prénom</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter First Name"
                      value={first_name}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </Form.Group>
                </div>
                <div className="col-md-6">
                  <Form.Group className="mb-3">
                    <Form.Label>Nom</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter Last Name"
                      value={last_name}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </Form.Group>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <Form.Group className="mb-3">
                    <Form.Label>Téléphone</Form.Label>
                    <Form.Control
                      type="tel"
                      placeholder="Enter Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </Form.Group>
                </div>
                <div className="col-md-6">
                  <Form.Group className="mb-3">
                    <Form.Label>Pays</Form.Label>
                    <Form.Select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                    >
                      <option value="">Select a Country</option>
                      {countries.map((c, index) => (
                        <option key={index} value={c}>{c}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </div>
              </div>

              {/* Sexe et Âge */}
              <div className="row">
  <div className="col-md-6">
    <Form.Group className="mb-3">
      <Form.Label>Sex</Form.Label>
      <Form.Select
        value={sex}
        onChange={(e) => setSex(e.target.value)}
        className="form-select"
      >
        <option value="">Select Sex</option>
        <option value="male">Homme</option>
        <option value="female">Femme</option>
      </Form.Select>
    </Form.Group>
  </div>
  <div className="col-md-6">
    <Form.Group className="mb-3">
      <Form.Label>Age</Form.Label>
      <Form.Control
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        min="0"
      />
    </Form.Group>
  </div>
</div>

              <div className="row">
                <div className="col-md-6">
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Form.Group>
                </div>
                <div className="col-md-6">
                  <Form.Group className="mb-3">
                    <Form.Label>Mot de Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Enter Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </Form.Group>
                </div>
              </div>

              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? "Registering..." : "Submit"}
              </Button>
              <span className="ms-3">
                Vous avez déja un compte?{" "}
                <Link to="/login" className="lien"> se connecter</Link>
              </span>
            </Form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Register;
