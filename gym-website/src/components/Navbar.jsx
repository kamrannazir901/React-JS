import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";
import { FaDumbbell } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { navbarMenu } from "../DummyData/data";
import ResponsiveNav from "./ResponsiveNav";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed z-10 top-0 w-full bg-white">
      <div className="container flex items-center justify-between">
        {/* logo */}
        <div className="flex flex-1 lg:flex-none items-center gap-1 uppercase font-bold md:text-xl link">
          <FaDumbbell size="30" />
          <span className="text-primary">Muscle</span>
          <span>Forge</span>
        </div>

        {/* menu links */}

        <div>
          <ul className="hidden lg:flex items-center gap-8 font-semibold">
            {navbarMenu.map((item) => {
              return (
                <li
                  key={item.id}
                  className="hover:text-primary duration-200 link"
                >
                  <a href={item.link}>{item.title}</a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* icons */}

        <div className="flex items-center gap-2">
          <button className="text-2xl hover:bg-primary hover:text-white duration-200 rounded-full p-1">
            <CiSearch />
          </button>
          {/* <button className="hidden md:block text-2xl hover:bg-primary hover:text-white duration-200 rounded-full p-1">
            <PiShoppingCartThin />
          </button> */}
          <button className="hidden md:block border-2 font-semibold rounded border-primary hover:bg-primary text-primary duration-200 hover:text-white px-4 py-1">
            <a href="#">Login</a>
          </button>
        </div>

        {/* mobile menu icon */}
        <div className="flex items-center pl-3 lg:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="text-2xl hover:bg-primary hover:text-white duration-200 rounded-full p-1"
          >
            <MdMenu />
          </button>
        </div>
      </div>
      <ResponsiveNav open={open} />
    </nav>
  );
};

export default Navbar;
