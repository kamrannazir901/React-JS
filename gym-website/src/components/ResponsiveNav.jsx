import { motion, AnimatePresence } from "motion/react";
import React from "react";
import { navbarMenu } from "../DummyData/data";

const ResponsiveNav = ({ open }) => {
  return (
    <div className="absolute top-15 left-0 w-full">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.5 }}
            className=" bg-primary py-4 mx-6 rounded-3xl"
          >
            <div>
              <ul className="flex flex-col gap-4 items-center font-semibold text-white text-lg">
                {navbarMenu.map((item) => {
                  return (
                    <li key={item.id}>
                      <a href={item.link}>{item.title}</a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResponsiveNav;
