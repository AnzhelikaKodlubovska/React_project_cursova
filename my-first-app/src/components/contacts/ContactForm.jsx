function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Повідомлення надіслано!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Ваше ім’я" required />
      <input type="email" placeholder="Email" required />
      <textarea placeholder="Ваше повідомлення" required />
      <button type="submit">Надіслати</button>
    </form>
  );
}

export default ContactForm;
