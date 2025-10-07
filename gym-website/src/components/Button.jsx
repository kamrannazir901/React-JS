import React from "react";

const Button = ({ text, type, className }) => {
  return (
    <button
      className={`border-2 font-semibold rounded border-primary  ${
        type === "dark"
          ? "text-white bg-primary"
          : "text-primary hover:bg-primary hover:text-white "
      }  duration-200 px-4 py-1 ${className}`}
    >
      <a href="#">{text}</a>
    </button>
  );
};

export default Button;
