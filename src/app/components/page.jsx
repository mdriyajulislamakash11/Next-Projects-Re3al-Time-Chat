import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-2 px-8 bg-blue-500 text-white">
      <h2>hello world!</h2>
      <ul className="flex  space-x-4 p-2 ">
        <Link href="/" className="text-white hover:text-gray-300">
          <li>Home</li>
        </Link>

        <Link href="/about" className="text-white hover:text-gray-300">
          <li>About</li>
        </Link>

        <Link href="/services" className="text-white hover:text-gray-300">
          <li>Services</li>
        </Link>

        <Link href="/contact" className="text-white hover:text-gray-300">
          <li>Contact</li>
        </Link>
      </ul>
    </div>
  );
};

export default Navbar;
