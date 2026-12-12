import React from "react";

const topItems = [
  {
    id: 11,
    name: "Men Hooded Zip Jacket",
    price: 86,
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    name: "Women Pastel Zip Jacket",
    price: 78,
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 13,
    name: "Men Classic Denim Jacket",
    price: 84,
    img: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 14,
    name: "Men Navy Bomber Jacket",
    price: 72,
    img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 15,
    name: "Women Cropped Zip Jacket",
    price: 68,
    img: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=600&q=80",
  },
];

const BestSeller = () => {
  return (
    <section className="my-14">
      <div className="text-center py-8">
        <div className="inline-flex gap-2 items-center mb-3 text-2xl sm:text-3xl">
          <p className="text-gray-500">
            BEST <span className="text-gray-800 font-medium">SELLERS</span>
          </p>
          <span className="w-8 sm:w-12 h-[2px] bg-gray-700"></span>
        </div>
        <p className="w-3/4 m-auto text-xs sm:text-sm text-gray-600">
          Most loved outerwear and everyday essentials chosen by our customers.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {topItems.map((item) => (
          <div key={item.id} className="text-gray-700 cursor-pointer group">
            <div className="overflow-hidden bg-gray-100">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-64 object-cover object-top group-hover:scale-105 transition duration-300"
              />
            </div>
            <p className="pt-3 pb-1 text-xs">{item.name}</p>
            <p className="text-sm font-medium">${item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;