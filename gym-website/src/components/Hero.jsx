import React from "react";
import { videos } from "../DummyData/data";
import Button from "./Button";
import { FaTrophy } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <section className="container">
      <div className="grid gap-4 md:gap-10 md:grid-cols-2 place-items-center">
        <div className="flex flex-col gap-4 md:gap-8 order-1 md:order-none">
          <h2 className="font-bold text-2xl md:text-3xl lg:text-5xl">
            Build Strength. Burn Fat. Forge{" "}
            <span className="text-primary">Confidence.</span>
          </h2>
          <p className="md:text-xl text-lg leading-tight">
            Join the ultimate training experience with expert coaches and
            high-end equipment.
          </p>
          <div className="flex items-center gap-2">
            <Button text="Explore Plans" className="py-2" />
            <Button text="Book Free Trial" type="dark" className="py-2" />
          </div>

          <div className="space-y-2">
            <motion.div
              animate={{ y: [0, -4, 4, -4, 4, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-2"
            >
              <FaTrophy className="text-primary" size="25" />
              <span className="text-gray">Top Rated Gym in Your City</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -2, 3, -3, 2, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-2"
            >
              <FaUsers className="text-primary" size="25" />
              <span className="text-gray">1000+ Active Members</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -4, 4, -2, 3, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-2"
            >
              <FaClock className="text-primary" size="25" />
              <span className="text-gray">Open 24/7</span>
            </motion.div>
          </div>
        </div>
        <div className="md:max-h-[500px] max-h-[400px] rounded-2xl overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            src={videos.herovideo}
            className="object-center rounded-2xl relative z-0 bottom-20 sm:bottom-40 md:bottom-20 object-cover w-full h-full"
          ></video>
        </div>
      </div>
    </section>
  );
};

export default Hero;
