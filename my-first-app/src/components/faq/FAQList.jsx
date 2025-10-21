import FAQItem from "./FAQItem";

function FAQList({ faqs }) {
  return (
    <div className="faq-list">
      {faqs.map((faq, i) => (
        <FAQItem key="{i}" question="{faq.q}" answer="{faq.a}" />
      ))}
    </div>
  );
}
export default FAQList;
