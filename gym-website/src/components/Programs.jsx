import React from "react";
import { images } from "../DummyData/data";

export const gymPrograms = [
  {
    id: "strength",
    title: "Strength Conditioning",
    desc: "Build lean muscle, increase power, and improve overall performance with expert-guided strength training sessions.",
    image: images.program1,
  },
  {
    id: "fat-burn-hiit",
    title: "Fat Burn",
    desc: "Burn calories fast with our high-intensity interval training sessions designed to keep your heart rate up and fat down.",
    image: images.program2,
  },
  {
    id: "yoga",
    title: "Yoga",
    desc: "Stretch, strengthen, and find balance with calming yoga and recovery classes to help your body heal and reset.",
    image: images.program3,
  },
];

const Programs = () => {
  return (
    <section className="container">
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-black/90 min-h-[250px] text-white gap-3 rounded-2xl flex flex-col items-center p-4 justify-center text-center">
          <h2 className="sechead">Our Training Programs</h2>
          <p className="leading-tight text-lg text-gray-200 w-[90%]">
            Whether you want to build muscle, lose weight, improve flexibility
            or boost endurance, we have a program for you led by expert
            trainers.
          </p>
        </div>

        {gymPrograms.map((item) => {
          return (
            <div
              key={item.id}
              className="relative cursor-default group h-[250px] md:h-[350px] rounded-2xl overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 duration-200"
              />
              <div className="bg-black/50 duration-200 flex flex-col items-center  justify-center text-white absolute inset-0 p-6 text-center">
                <h4 className="font-semibold text-2xl ">{item.title}</h4>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Programs;
