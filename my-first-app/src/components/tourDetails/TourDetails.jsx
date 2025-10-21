import BookingForm from "./BookingForm";

function TourDetails({ tour }) {
  return (
    <div className="tour-details">
      <h2>{tour.title}</h2>
      <img src={tour.image} alt={tour.title} />
      <p>{tour.description}</p>
      <p>Ціна: {tour.price} грн</p>
      <BookingForm tourId={tour.id} />
    </div>
  );
}
export default TourDetails;
