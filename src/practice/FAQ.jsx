
import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "What products do you sell?",
    answer: "We sell brownies, rolls, cookies and cupcakes.",
  },
  {
    id: 2,
    question: "How can I place an order?",
    answer: "You can select your favourite products and place an order.",
  },
  {
    id: 3,
    question: "Do you offer delivery?",
    answer: "Yes, we offer delivery to our customers.",
  },
  {
    id: 4,
    question: "Can I cancel my order?",
    answer: "Please contact our shop to request an order cancellation.",
  },
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? "-" : "+"} {question}
      </button>

      {open && <p>{answer}</p>}
    </div>
  );
}

function FAQ() {
  return (
    <div>
      <h2>Frequently Asked Questions</h2>

      {faqs.map((faq) => (
        <FAQItem
          key={faq.id}
          question={faq.question}
          answer={faq.answer}
        />
      ))}
    </div>
  );
}

export default FAQ;
