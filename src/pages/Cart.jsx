import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CART_KEY = "forever_cart";
const ORDERS_KEY = "forever_orders_list";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  const loadCart = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY)) || [];
      setCartItems(Array.isArray(saved) ? saved : []);
    } catch {
      setCartItems([]);
    }
  };

  useEffect(() => {
    loadCart();
    window.addEventListener("cartUpdated", loadCart);
    window.addEventListener("storage", loadCart);
    return () => {
      window.removeEventListener("cartUpdated", loadCart);
      window.removeEventListener("storage", loadCart);
    };
  }, []);

  const saveCart = (updated) => {
    setCartItems(updated);
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQty = (id, delta) => {
    const updated = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: (Number(item.quantity) || 1) + delta }
          : item
      )
      .filter((item) => (Number(item.quantity) || 0) > 0);
    saveCart(updated);
  };

  const removeItem = (id) => {
    saveCart(cartItems.filter((item) => item.id !== id));
  };

  const placeOrderNow = () => {
    if (cartItems.length === 0) return;

    let existingOrders = [];
    try {
      existingOrders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch {
      existingOrders = [];
    }

    const newOrders = cartItems.map((item, index) => ({
      id: `ORD-${Date.now().toString().slice(-5)}-${index + 1}`,
      item: item.name,
      price: (Number(item.price) || 0) * (Number(item.quantity) || 1),
      quantity: Number(item.quantity) || 1,
      size: item.size || "M",
      payment: "COD",
      date: new Date().toLocaleDateString(),
      status: "Order Placed",
    }));

    localStorage.setItem(
      ORDERS_KEY,
      JSON.stringify([...newOrders, ...existingOrders])
    );
    saveCart([]);
    navigate("/orders");
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  );

  return (
    <section className="border-t pt-10 pb-20">
      <div className="text-2xl mb-6">
        <div className="inline-flex gap-2 items-center">
          <p className="text-gray-500">
            YOUR <span className="text-gray-700 font-medium">CART</span>
          </p>
          <span className="w-8 sm:w-12 h-[1.5px] bg-gray-700"></span>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="py-12 text-center text-gray-500 text-sm">
          <p className="mb-4">Aapka cart abhi khaali hai.</p>
          <Link to="/collection" className="underline text-gray-800">
            Collection par jayein
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="py-4 border-t border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-20 object-cover rounded border bg-gray-100"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
                    <span className="font-medium text-gray-900">${item.price}</span>
                    <span className="px-2 py-0.5 border bg-gray-50">
                      {item.size || "M"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, -1)}
                    className="px-2.5 py-1 text-sm cursor-pointer hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-medium">
                    {item.quantity || 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, 1)}
                    className="px-2.5 py-1 text-sm cursor-pointer hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>

                <p className="text-sm font-medium w-16 text-right">
                  ${(Number(item.price) || 0) * (Number(item.quantity) || 1)}
                </p>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="text-xs text-red-600 font-semibold cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 p-5 border">
            <div>
              <p className="text-sm text-gray-600">
                Subtotal: <strong className="text-gray-900">${subtotal}</strong>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Shipping: $10 | Total:{" "}
                <strong className="text-gray-900">${subtotal + 10}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={placeOrderNow}
              className="bg-black text-white text-xs sm:text-sm px-7 py-3 cursor-pointer hover:bg-gray-800"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;