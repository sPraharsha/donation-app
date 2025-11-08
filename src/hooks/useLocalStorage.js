import { createContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const DonationContext = createContext();

export const DonationProvider = ({ children }) => {
  const [donations, setDonations] = useLocalStorage("donations", []);
  const [totalDonations, setTotalDonations] = useLocalStorage("totalDonations", 0);

  return (
    <DonationContext.Provider value={{ donations, setDonations, totalDonations, setTotalDonations }}>
      {children}
    </DonationContext.Provider>
  );
};
