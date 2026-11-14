"use client";

import SubTitle from "@/components/ui/SubTitle/SubTitle";
import "./faqs.css";
import { useState } from "react";

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  const faqs = [
    {
      question: "What is VÉRSE and how does it work?",
      answer:
        "VÉRSE is a premium credit card designed to make everyday shopping more rewarding. Enjoy exclusive discounts, priority checkout and special privileges at our selected partner stores.",
    },
    {
      question: "Where can I use my VÉRSE credit card?",
      answer:
        "You can use VÉRSE anywhere your card's payment network is accepted. However, exclusive shopping privileges and discounts are available at participating partner merchants.",
    },
    {
      question: "How does priority checkout work?",
      answer:
        "At selected partner stores, VÉRSE members get access to dedicated priority checkout counters, helping you enjoy a faster and more convenient shopping experience.",
    },
    {
      question: "How do I access exclusive discounts?",
      answer:
        "Simply pay using your VÉRSE card at participating stores. Eligible discounts and offers will be applied according to the merchant's offer terms and conditions.",
    },
    {
      question: "Are there any joining or annual fees?",
      answer:
        "VÉRSE offers transparent membership pricing. Your joining fee, annual fee and applicable charges will be clearly communicated before you apply.",
    },
    {
      question: "Can I use VÉRSE for online purchases?",
      answer:
        "Yes. You can use your VÉRSE card for eligible online and offline purchases wherever the payment network is accepted.",
    },
  ];
  return (
    <section id="faqs" className="section-faqs">
      <div className="container">
        <div className="faqs-wrapper">
          <div className="section-head-wrap">
            <SubTitle text={`FAQ`} />
            <h2 className="section-heading" data-text-animation="reveal">Frequently asked questions.</h2>
          </div>

          <div className="faqs">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div className={`faq-block ${isActive ? "active" : ""}`}  key={index} data-text-animation="fade">
                  <button className="faq-ques-block"
                  onClick={() => toggleFAQ(index)}
                  >
                    <h4 className="faq-ques">
                      {faq.question}
                    </h4>
                    <div className={`plusminus ${isActive ? "active" : ""}`}></div>
                  </button>

                  <div className="faq-ans-block">
                    <div className="faq-ans-inner">

                    <p className="faq-ans">
                      {faq.answer}
                    </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
