import React, { useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

const DonationForm = () => {

  const { ngoId } = useParams();  
  const [form, setForm] = useState({ itemName: "", quantity: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/donations", {
        ...form,
        ngoId
      });
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Donate Items</h2>

      <p>Donating to NGO ID: {ngoId}</p>
      
      <input
        type="text"
        name="itemName"
        placeholder="Item Name"
        onChange={handleChange}
        required
      />
      <br />
      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        onChange={handleChange}
        required
      />
      <br />
      <button type="submit">Donate</button>
    </form>
  );
};

export default DonationForm;
