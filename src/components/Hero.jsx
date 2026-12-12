import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="flex flex-col sm:flex-row border border-gray-400 mt-3">
      <div className="w-full sm:w-1/2 flex items-center justify-center py-12 sm:py-0">
        <div className="text-gray-700 px-6">
          <div className="flex items-center gap-2">
            <span className="w-8 md:w-11 h-[2px] bg-gray-700"></span>
            <p className="font-medium text-xs md:text-sm tracking-wider">
              OUR BESTSELLERS
            </p>
          </div>

          <h1 className="font-serif text-3xl sm:py-3 lg:text-5xl leading-relaxed">
            Latest Arrivals
          </h1>

          <div className="flex items-center gap-2">
            <Link className="font-semibold text-xs md:text-sm tracking-wider" to="/collection">
              SHOP NOW
            </Link>
            <span className="w-8 md:w-11 h-[1.5px] bg-gray-700"></span>
          </div>
        </div>
      </div>

      <div className="w-full sm:w-1/2 bg-[#f8cec4] max-h-[460px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80"
          alt="Latest Arrivals"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </section>
  );
};

export default Hero;