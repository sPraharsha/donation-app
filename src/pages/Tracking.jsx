import React, { useState, useEffect } from "react";

export default function Tracking() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    setTimeout(() => {
      setStatus("Your donation is on the way to the distribution center 🚚");
    }, 2000);
  }, []);

  return (
    <div className="container text-center mt-5">
      <h2>Donation Tracking</h2>
      <p className="mt-4">{status}</p>
    </div>
  );
}
