import React from "react";

const Footer = () => {
  return (
    <footer className="mt-24">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 text-sm">
        <div>
          <p className="text-2xl font-bold tracking-widest text-gray-900 mb-5">
            FOREVER<span className="text-pink-400">.</span>
          </p>
          <p className="w-full md:w-2/3 text-gray-600 leading-relaxed text-xs sm:text-sm">
            Modern wardrobe essentials crafted with quality fabrics and clean design for effortless everyday dressing.
          </p>
        </div>

        <div>
          <p className="text-lg font-medium mb-5 text-gray-900">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600 text-xs sm:text-sm">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className="text-lg font-medium mb-5 text-gray-900">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600 text-xs sm:text-sm">
            <li>+1-212-456-7890</li>
            <li>contact@foreveryou.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr className="border-gray-200" />
        <p className="py-5 text-xs text-center text-gray-600">
          Copyright 2026@ forever.com - All Right Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;