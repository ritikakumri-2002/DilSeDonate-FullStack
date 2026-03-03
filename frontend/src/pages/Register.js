import React,{ useState } from "react";
import API from "../services/api";

const Register = () => {
    const [form, setForm] = useState({name: "", email:"", password: ""});

    const handleChange = (e) =>
        setForm({...form, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("Form data being sent:", form);
            const res = await API.post("/auth/register", form);
            alert(res.data.message);
        } catch (err) {
            alert(err.response.data.message);
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input
               type="text"
               name="name"
               placeholder="Name"
               onChange={handleChange}
               required
            />
            <br />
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
              placeholder="password"
              onChange={handleChange}
              required
            />  
            <button type="submit">Register</button>


        </form>
    );

};

export default Register;