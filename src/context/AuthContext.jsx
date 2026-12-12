import React, { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const initialOrders = [
  {
    id: "ORD-1042",
    date: "Dec 05, 2026",
    item: "Men Hooded Zip Jacket",
    size: "L",
    quantity: 1,
    price: 86,
    payment: "COD",
    status: "Shipped",
  },
  {
    id: "ORD-1038",
    date: "Nov 28, 2026",
    item: "Women Pastel Zip Jacket",
    size: "M",
    quantity: 2,
    price: 78,
    payment: "Card",
    status: "Delivered",
  },
];

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("forever_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("forever_orders");
    return savedOrders ? JSON.parse(savedOrders) : initialOrders;
  });

  const loginUser = ({ name, email }) => {
    const userData = {
      name: name?.trim() || email.split("@")[0],
      email: email.trim(),
    };
    setUser(userData);
    localStorage.setItem("forever_user", JSON.stringify(userData));
    toast.success(`Welcome, ${userData.name}!`);
    navigate("/");
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("forever_user");
    toast.info("You have been logged out.");
    navigate("/login");
  };

  const trackOrderStatus = (orderId) => {
    setOrders((prev) => {
      const updated = prev.map((ord) =>
        ord.id === orderId ? { ...ord, status: "Out for Delivery" } : ord
      );
      localStorage.setItem("forever_orders", JSON.stringify(updated));
      return updated;
    });
    toast.success(`Status updated for ${orderId}`);
  };

  return (
    <AuthContext.Provider
      value={{ user, orders, loginUser, logoutUser, trackOrderStatus }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);