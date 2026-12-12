import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const allProducts = [
  // MEN (9 items)
  {
    id: 201,
    name: "Men Casual Linen Button Shirt",
    price: 54,
    category: "Men",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 202,
    name: "Men Oversized Streetwear Hoodie",
    price: 78,
    category: "Men",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 203,
    name: "Men Classic Chino Trousers",
    price: 65,
    category: "Men",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 204,
    name: "Men Checked Flannel Overshirt",
    price: 62,
    category: "Men",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 205,
    name: "Men Quilted Puffer Winter Coat",
    price: 110,
    category: "Men",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 206,
    name: "Men Relaxed Fit Jogger Pants",
    price: 48,
    category: "Men",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 207,
    name: "Men Ribbed Knit Turtleneck Sweater",
    price: 74,
    category: "Men",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 208,
    name: "Men Tailored Formal Dress Shirt",
    price: 58,
    category: "Men",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 209,
    name: "Men Straight Leg Raw Denim",
    price: 82,
    category: "Men",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
  },

  // WOMEN (9 items)
  {
    id: 210,
    name: "Women Ribbed Knit Cardigan",
    price: 64,
    category: "Women",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 211,
    name: "Women High-Waist Wide Leg Trousers",
    price: 68,
    category: "Women",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 212,
    name: "Women Floral Chiffon Blouse",
    price: 45,
    category: "Women",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 213,
    name: "Women Belted Wool Trench Coat",
    price: 125,
    category: "Women",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 214,
    name: "Women Pleated Midi Skirt",
    price: 52,
    category: "Women",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 215,
    name: "Women Satin Button-Down Shirt",
    price: 59,
    category: "Women",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 216,
    name: "Women Cozy Fleece Pullover",
    price: 62,
    category: "Women",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 217,
    name: "Women High-Rise Straight Jeans",
    price: 72,
    category: "Women",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 218,
    name: "Women Puff Sleeve Cotton Top",
    price: 38,
    category: "Women",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=80",
  },

  // KIDS (8 items)
  {
    id: 219,
    name: "Kids Striped Cotton T-Shirt",
    price: 24,
    category: "Kids",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 220,
    name: "Kids Cozy Hooded Sweatshirt",
    price: 38,
    category: "Kids",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 221,
    name: "Kids Denim Overall Dungarees",
    price: 44,
    category: "Kids",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 222,
    name: "Kids Pastel Knit Sweater",
    price: 36,
    category: "Kids",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 223,
    name: "Kids Soft Cotton Jogger Pants",
    price: 29,
    category: "Kids",
    subCategory: "Bottomwear",
    img: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 224,
    name: "Kids Printed Summer Shirt",
    price: 27,
    category: "Kids",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 225,
    name: "Kids Quilted Warm Jacket",
    price: 49,
    category: "Kids",
    subCategory: "Winterwear",
    img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 226,
    name: "Kids Casual Polo Tee",
    price: 26,
    category: "Kids",
    subCategory: "Topwear",
    img: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=600&q=80",
  },
];

const Collection = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [showFilter, setShowFilter] = useState(false);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  const [filterProducts, setFilterProducts] = useState(allProducts);
  const [addedId, setAddedId] = useState(null);
  const [localCart, setLocalCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("forever_cart")) || [];
    } catch {
      return [];
    }
  });

  const handleAddToCart = (item) => {
    setLocalCart((prev) => {
      const existingIndex = prev.findIndex((p) => p.id === item.id);
      let updated;
      if (existingIndex > -1) {
        updated = prev.map((p, idx) =>
          idx === existingIndex ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        updated = [...prev, { ...item, size: "M", quantity: 1 }];
      }
      localStorage.setItem("forever_cart", JSON.stringify(updated));
      window.dispatchEvent(new Event("cartUpdated"));
      return updated;
    });

    setAddedId(item.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 1000);
  };

  const getItemQty = (id) => {
    const found = localCart.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const toggleCategory = (e) => {
    const val = e.target.value;
    setCategory((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const toggleSubCategory = (e) => {
    const val = e.target.value;
    setSubCategory((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  useEffect(() => {
    let productsCopy = [...allProducts];

    if (searchQuery.trim()) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    if (sortType === "low-high") {
      productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      productsCopy.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(productsCopy);
  }, [category, subCategory, sortType, searchQuery]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Left Sidebar Filters */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2 text-gray-800"
        >
          FILTERS
          <i
            className={`fa-solid fa-chevron-right text-xs sm:hidden transition-transform ${
              showFilter ? "rotate-90" : ""
            }`}
          ></i>
        </p>

        {/* Category Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium text-gray-800">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <label className="flex gap-2 items-center cursor-pointer">
              <input
                type="checkbox"
                value="Men"
                checked={category.includes("Men")}
                onChange={toggleCategory}
                className="w-3.5 h-3.5"
              />
              Men
            </label>
            <label className="flex gap-2 items-center cursor-pointer">
              <input
                type="checkbox"
                value="Women"
                checked={category.includes("Women")}
                onChange={toggleCategory}
                className="w-3.5 h-3.5"
              />
              Women
            </label>
            <label className="flex gap-2 items-center cursor-pointer">
              <input
                type="checkbox"
                value="Kids"
                checked={category.includes("Kids")}
                onChange={toggleCategory}
                className="w-3.5 h-3.5"
              />
              Kids
            </label>
          </div>
        </div>

        {/* SubCategory / Type Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-5 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium text-gray-800">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <label className="flex gap-2 items-center cursor-pointer">
              <input
                type="checkbox"
                value="Topwear"
                checked={subCategory.includes("Topwear")}
                onChange={toggleSubCategory}
                className="w-3.5 h-3.5"
              />
              Topwear
            </label>
            <label className="flex gap-2 items-center cursor-pointer">
              <input
                type="checkbox"
                value="Bottomwear"
                checked={subCategory.includes("Bottomwear")}
                onChange={toggleSubCategory}
                className="w-3.5 h-3.5"
              />
              Bottomwear
            </label>
            <label className="flex gap-2 items-center cursor-pointer">
              <input
                type="checkbox"
                value="Winterwear"
                checked={subCategory.includes("Winterwear")}
                onChange={toggleSubCategory}
                className="w-3.5 h-3.5"
              />
              Winterwear
            </label>
          </div>
        </div>
      </div>

      {/* Right Side Products Grid */}
      <div className="flex-1">
        <div className="flex justify-between items-center text-base sm:text-2xl mb-4">
          <div className="inline-flex gap-2 items-center">
            <p className="text-gray-500">
              ALL <span className="text-gray-700 font-medium">COLLECTIONS</span>
            </p>
            <span className="w-8 sm:w-12 h-[1.5px] bg-gray-700"></span>
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="border-2 border-gray-300 text-xs sm:text-sm px-3 py-2 outline-none cursor-pointer"
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Active Search Pill */}
        {searchQuery && (
          <div className="mb-4 flex items-center gap-2 text-xs text-gray-600">
            <span>
              Showing results for: <strong>"{searchQuery}"</strong>
            </span>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="underline text-black cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}

        {/* 4-Column Product Grid */}
        {filterProducts.length === 0 ? (
          <p className="text-gray-500 text-sm py-12 text-center">
            No matching products found. Try clearing filters.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
            {filterProducts.map((item) => {
              const qty = getItemQty(item.id);
              const isJustAdded = addedId === item.id;

              return (
                <div
                  key={item.id}
                  className="text-gray-700 group flex flex-col justify-between"
                >
                  <div>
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

                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    className={`mt-2.5 w-full py-2 text-xs font-medium tracking-wide transition cursor-pointer ${
                      isJustAdded
                        ? "bg-green-700 text-white"
                        : "bg-black text-white hover:bg-gray-800"
                    }`}
                  >
                    {isJustAdded
                      ? "ADDED TO CART ✓"
                      : qty > 0
                      ? `ADD TO CART (${qty})`
                      : "ADD TO CART"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;