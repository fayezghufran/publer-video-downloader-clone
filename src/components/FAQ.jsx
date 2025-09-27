import React, { useState } from "react";

const faqs = [
  {
    question: "Is this tool free?",
    answer:
      "Yes! This tool is entirely free. You don't need a Publer account to use it, but we would appreciate a"
  },
  {
    question: "Do I need to install any software?",
    answer:
      "No installation required! You can use our downloader directly from the browser."
  },
  {
    question: "Which platforms are supported?",
    answer:
      "Our tool supports downloading from popular platforms like YouTube, Instagram, Facebook, and more."
  },
  {
    question: "Is my data safe while using this tool?",
    answer:
      "Absolutely. We don’t store your downloaded files or track personal information."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-section">
      <section className="container faq-content">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <p className="faq-description">
          Most common questions and answers related to the media downloader. If
          you’re still not finding what you need, chat with us or visit our Help
          Center.
        </p>

        <div className="faq-accordion">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                onClick={() => toggleAccordion(index)}
                className={`faq-question ${
                  openIndex === index ? "active" : ""
                }`}
              >
                {faq.question}
                <span className="faq-icon">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FAQ;
