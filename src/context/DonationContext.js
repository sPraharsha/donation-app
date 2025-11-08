import { createContext, useState } from "react";

export const DonationContext = createContext();

export const DonationProvider = ({ children }) => {
  const [donations, setDonations] = useState([]);
  const [totalDonations, setTotalDonations] = useState(0);

  return (
    <DonationContext.Provider value={{ donations, setDonations, totalDonations, setTotalDonations }}>
      {children}
    </DonationContext.Provider>
  );
};
