function BookingForm({ tourId }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Бронювання збережено!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Ваше ім’я та прізвище" required />
      <input type="email" placeholder="Email" required />
      <button type="submit">Забронювати</button>
    </form>
  );
}
export default BookingForm;
