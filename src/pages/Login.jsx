import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [currentState, setCurrentState] = useState("Sign In"); // "Sign In" | "Sign Up"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { user, loginUser, logoutUser } = useAuth();

  const onSubmitHandler = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    loginUser({ name, email });
    setName("");
    setEmail("");
    setPassword("");
  };

  if (user) {
    return (
      <div className="max-w-md mx-auto my-20 p-6 border border-gray-200 text-center">
        <h2 className="text-2xl font-serif text-gray-800 mb-2">Signed In</h2>
        <p className="text-sm text-gray-600 mb-1">
          <strong>Name:</strong> {user.name}
        </p>
        <p className="text-sm text-gray-600 mb-6">
          <strong>Email:</strong> {user.email}
        </p>
        <button
          type="button"
          onClick={logoutUser}
          className="bg-black text-white text-xs tracking-widest px-8 py-3 cursor-pointer"
        >
          LOGOUT
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800 mb-20"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-4">
        <p className="font-serif text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      {currentState === "Sign Up" && (
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-800 text-sm outline-none"
          placeholder="Full Name"
          required
        />
      )}

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-3 py-2 border border-gray-800 text-sm outline-none"
        placeholder="Email address"
        required
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-3 py-2 border border-gray-800 text-sm outline-none"
        placeholder="Password"
        required
      />

      <div className="w-full flex justify-between text-xs text-gray-600 -mt-1">
        <span className="cursor-pointer hover:text-black">Forgot password?</span>
        {currentState === "Sign In" ? (
          <span
            onClick={() => setCurrentState("Sign Up")}
            className="cursor-pointer hover:text-black font-medium"
          >
            Create account
          </span>
        ) : (
          <span
            onClick={() => setCurrentState("Sign In")}
            className="cursor-pointer hover:text-black font-medium"
          >
            Sign In Here
          </span>
        )}
      </div>

      <button
        type="submit"
        className="bg-black text-white font-light text-xs tracking-widest px-8 py-3 mt-4 cursor-pointer hover:bg-gray-900"
      >
        {currentState === "Sign In" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
};

export default Login;