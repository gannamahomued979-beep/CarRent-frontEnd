import { featuredCars } from "../Data";
import CarCard from "./CarCard";

export default function FeaturedCars() {
  return (
    <section className="py-20" style={{ marginBottom: "48px" }}>
      <h2 className="text-3xl text-center font-bold mb-10">
      </h2>

     <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="max-w-7xl mx-auto px-8">
        {featuredCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}