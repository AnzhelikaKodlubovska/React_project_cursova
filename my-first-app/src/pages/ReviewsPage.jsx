import React, { useState } from "react";
import ReviewList from "../components/reviews/Reviewlist";
import AddReviewForm from "../components/reviews/AddReviewForm";

function ReviewsPage() {
  const [reviews, setReviews] = useState([
    { name: "Олена", text: "Неймовірна поїздка!", rating: 5 },
    { name: "Ігор", text: "Все організовано чудово.", rating: 4 },
  ]);

  const addReview = (newReview) => {
    setReviews([...reviews, newReview]);
  };

  return (
    <main>
      <h2>Відгуки клієнтів</h2>
      <ReviewList reviews={reviews} />
      <AddReviewForm onAdd={addReview} />
    </main>
  );
}

export default ReviewsPage;
