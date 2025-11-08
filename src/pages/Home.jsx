import React from "react";
import { Link } from "react-router-dom";
import donationsImg from "../assets/donation.jpg";
import storiesImg from "../assets/hope.jpg";
import volunteersImg from "../assets/volunteers.jpg";
import trackingImg from "../assets/tracking.jpg";


export default function Home() {
  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">Helping Hands Foundation</h1>

      <div className="row justify-content-center">
        {/* Donations */}
        <div className="col-md-3 col-sm-6 mb-4">
          <Link to="/donate" style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src={donationsImg}
              alt="Donations"
              className="img-fluid rounded shadow"
            />
            <h5 className="mt-2">Donations</h5>
          </Link>
        </div>

        {/* Stories of Hope */}
        <div className="col-md-3 col-sm-6 mb-4">
          <Link to="/stories" style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src={storiesImg}
              alt="Stories of Hope"
              className="img-fluid rounded shadow"
            />
            <h5 className="mt-2">Stories of Hope</h5>
          </Link>
        </div>

        {/* Volunteers */}
        <div className="col-md-3 col-sm-6 mb-4">
          <Link to="/view-donations" style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src={volunteersImg}
              alt="Volunteers"
              className="img-fluid rounded shadow"
            />
            <h5 className="mt-2">Volunteers</h5>
          </Link>
        </div>

        {/* Tracking */}
        <div className="col-md-3 col-sm-6 mb-4">
          <Link to="/tracking" style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src={trackingImg}
              alt="Tracking"
              className="img-fluid rounded shadow"
            />
            <h5 className="mt-2">Tracking</h5>
          </Link>
        </div>
      </div>
    </div>
  );
}
