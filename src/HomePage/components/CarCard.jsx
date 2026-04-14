import { Link } from "react-router-dom";
import "./CarCard.css";

export default function CarCard({ car }) {
  return (
    <div className="car-card">
      <img src={car.image} className="car-card-img" />

      <div className="car-card-body">
        <h3 className="car-card-name">{car.name}</h3>
        <p className="car-card-type">{car.type}</p>
        <p className="car-card-price">${car.price}/day</p>

        <Link to="/signup" className="car-card-btn">Details</Link>
      </div>
    </div>
  );
}