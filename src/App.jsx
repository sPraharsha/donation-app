import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import DonationForm from "./pages/DonationForm";
import ViewDonations from "./pages/ViewDonations";
import Tracking from "./pages/Tracking";
import StoriesOfHope from "./pages/StoriesOfHope";
import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <nav className="d-flex justify-content-center mb-4">
        <Link to="/" className="mx-3">Home</Link>
        <Link to="/login" className="mx-3">Login</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donate" element={<DonationForm />} />
        <Route path="/stories" element={<StoriesOfHope />} />
        <Route path="/view-donations" element={<ViewDonations />} />
        <Route path="/tracking" element={<Tracking />} />   
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
