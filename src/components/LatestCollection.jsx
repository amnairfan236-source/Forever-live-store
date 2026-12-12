import React from "react";

const sampleProducts = [
  {
    id: 1,
    name: "Men Relaxed Cotton Polo",
    price: 80,
    img: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Men Tapered Cargo Trousers",
    price: 72,
    img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Women Crew Neck Top",
    price: 36,
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Women Classic Black Tee",
    price: 30,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Men Slim Fit Dark Jeans",
    price: 70,
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Men Hooded Zip Jacket",
    price: 86,
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Kids Printed Slim Trousers",
    price: 56,
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Boys Cotton Tank Top",
    price: 26,
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "Men Utility Vest Layered Tee",
    price: 77,
    img: "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 10,
    name: "Boys Graphic Crew T-Shirt",
    price: 25,
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80",
  },
];

const LatestCollection = () => {
  return (
    <section className="my-14">
      <div className="text-center py-8">
        <div className="inline-flex gap-2 items-center mb-3 text-2xl sm:text-3xl">
          <p className="text-gray-500">
            LATEST <span className="text-gray-800 font-medium">COLLECTIONS</span>
          </p>
          <span className="w-8 sm:w-12 h-[2px] bg-gray-700"></span>
        </div>
        <p className="w-3/4 m-auto text-xs sm:text-sm text-gray-600">
          Discover newly added seasonal styles designed for everyday comfort and modern wear.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {sampleProducts.map((item) => (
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

export default LatestCollection;