import React, { useContext } from "react";
import { DonationContext } from "../context/DonationContext";

function ViewDonations() {
  const { donations } = useContext(DonationContext);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Donations Received</h2>

      {donations.length === 0 ? (
        <p>No donations yet.</p>
      ) : (
        donations.map((d, index) => (
          <div key={index} style={{ padding: "10px", border: "1px solid gray", margin: "10px", borderRadius: "6px" }}>
            <strong>{d.item}</strong>
            <p>Donor: {d.name}</p>
            <p>{d.desc}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewDonations;
