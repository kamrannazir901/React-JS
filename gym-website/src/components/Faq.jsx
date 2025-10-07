import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

const Faq = ({ id, question, answers }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col border border-primary overflow-hidden rounded-lg ">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq${id}`}
        id={`faq-button${id}`}
        className="flex bg-primary text-white items-center text-xl justify-between gap-4 p-4 font-semibold"
      >
        <span className="text-left">{question}</span>
        {open ? (
          <FaMinus className="text-sm" />
        ) : (
          <FaPlus className="text-sm" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            id={`faq${id}`}
            role="region"
            aria-labelledby={`faq-button${id}`}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-2">
              {answers.map((item, i) => (
                <p key={i}>
                  {i + 1}. {item}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Faq;
