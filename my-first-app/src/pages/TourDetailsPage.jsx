import React from "react";
import { useParams } from "react-router-dom";
import { tours } from "../data/mockTours";
import TourDetails from "../components/tourDetails/TourDetails";
import "../styles/TourDetails.css";

function TourDetailsPage() {
  const { id } = useParams();
  const tour = tours.find((t) => t.id === parseInt(id));

  return (
    <main>{tour ? <TourDetails tour={tour} /> : <p>Тур не знайдено</p>}</main>
  );
}

export default TourDetailsPage;
