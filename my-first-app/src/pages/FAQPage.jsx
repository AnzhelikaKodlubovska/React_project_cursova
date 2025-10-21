import React from "react";
import FAQList from "../components/faq/FAQList";

const faqs = [
  {
    q: "Як забронювати тур?",
    a: "Заповніть форму на сторінці туру або зв’яжіться з оператором.",
  },
  {
    q: "Чи можна змінити дату?",
    a: "Так, за умови наявності місць. Зв’яжіться з нами.",
  },
];

function FAQPage() {
  return (
    <main>
      <h2>Часті запитання</h2>
      <FAQList faqs={faqs} />
    </main>
  );
}

export default FAQPage;
