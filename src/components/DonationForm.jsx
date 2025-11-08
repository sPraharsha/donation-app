import React, { useState, useContext } from "react";
import { DonationContext } from "../context/DonationContext";

function DonationForm() {
  const { donations, setDonations, totalDonations, setTotalDonations } =
    useContext(DonationContext);

  const [donorName, setDonorName] = useState("");
  const [item, setItem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (donorName && item) {
      const newDonation = { id: Date.now(), donorName, item };
      setDonations([...donations, newDonation]);
      setTotalDonations(totalDonations + 1);
      setDonorName("");
      setItem("");
    }
  };

  return (
    <div className="card p-3 shadow-sm">
      <h2>Donate Items</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Item to Donate"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <button type="submit" className="btn btn-primary mt-2">
          Donate
        </button>
      </form>

      <h4 className="mt-3">Total Donations: {totalDonations}</h4>

      <ul>
        {donations.map((d) => (
          <li key={d.id}>
            {d.donorName} donated {d.item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonationForm;
