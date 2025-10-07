import React from "react";
import Button from "./Button";
import Faq from "./Faq";
import { images } from "../DummyData/data";

const faqs = [
  {
    id: "faq1",
    question: "What are your membership plans?",
    answers: [
      "We offer daily, monthly, and yearly plans.",
      "You can choose based on your budget and schedule.",
      "Special discounts are available for students and corporate groups.",
    ],
  },
  {
    id: "faq2",
    question: "Do you provide personal training?",
    answers: [
      "Yes, we offer one-on-one personal training sessions.",
      "Our certified trainers design custom workout and nutrition plans.",
    ],
  },
  {
    id: "faq3",
    question: "Are you open 24/7?",
    answers: [
      "Yes, our gym is open 24/7 so you can train at your convenience.",
      "Staffed hours may vary, but access is always available for members.",
    ],
  },
  {
    id: "faq4",
    question: "Is there a trial available?",
    answers: [
      "Yes, we offer a free one-day trial for first-time visitors.",
      "You can sign up online or visit the front desk.",
    ],
  },
];

const Faqs = () => {
  return (
    <section className="container">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="flex justify-between flex-wrap md:flex-nowrap gap-4 items-start">
          <div className="flex flex-col gap-4 items-start">
            <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold">
              Frequently Asked Questions
            </h3>
            <p>
              Got questions? We’ve got answers. Here are some of the most common
              things people ask about MuscleForge.
            </p>
          </div>
          <img
            src={images.faqimage}
            className="max-w-[300px] lg:block hidden"
            alt=""
          />
        </div>
        <div className="flex flex-col gap-4 w-full">
          {faqs.map((item) => (
            <Faq key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faqs;
