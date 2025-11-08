import React, { useState, useContext } from "react";
import { DonationContext } from "../context/DonationContext";

function Donate() {
  const { donations, setDonations } = useContext(DonationContext);

  const [name, setName] = useState("");
  const [item, setItem] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDonation = { name, item, desc };
    setDonations([...donations, newDonation]);

    setName("");
    setItem("");
    setDesc("");

    alert("Donation Submitted ✅");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Donate an Item</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", width: "300px", gap: "10px" }}>

        <input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />

        <input placeholder="Item Name (Clothes, Books etc.)" value={item} onChange={(e) => setItem(e.target.value)} required />

        <textarea placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />

        <button type="submit" style={{ padding: "8px", cursor: "pointer" }}>Submit</button>
      </form>
    </div>
  );
}

export default Donate;
