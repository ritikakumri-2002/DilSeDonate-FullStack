import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [form, setForm] = useState({email: "", password: ""});
    const navigate = useNavigate();

    const handleChange = (e) =>
        setForm({...form, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post("/auth/login", form);
            alert(res.data.message);
            localStorage.setItem("token", res.data.token);

            navigate("/");
        }catch (err) {
            alert(err.response?.data?.message || "Login failed");
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <br />
            <input 
               type="password"
               name="password"
               placeholder="Password"
               onChange={handleChange}
               required
            />
            <br />
            <button type="submit">Login</button>     
        </form>
    );
};

export default Login;