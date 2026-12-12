import React from "react";

const OurPolicy = () => {
  return (
    <section className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-4 text-center py-20 text-xs sm:text-sm text-gray-700">
      <div>
        <i className="fa-solid fa-arrows-rotate text-3xl mb-4 text-gray-900"></i>
        <p className="font-semibold text-gray-900">Easy Exchange Policy</p>
        <p className="text-gray-400 mt-1">We offer hassle free exchange policy</p>
      </div>

      <div>
        <i className="fa-solid fa-circle-check text-3xl mb-4 text-gray-900"></i>
        <p className="font-semibold text-gray-900">7 Days Return Policy</p>
        <p className="text-gray-400 mt-1">We provide 7 days free return policy</p>
      </div>

      <div>
        <i className="fa-solid fa-headset text-3xl mb-4 text-gray-900"></i>
        <p className="font-semibold text-gray-900">Best customer support</p>
        <p className="text-gray-400 mt-1">We provide 24/7 customer support</p>
      </div>
    </section>
  );
};

export default OurPolicy;