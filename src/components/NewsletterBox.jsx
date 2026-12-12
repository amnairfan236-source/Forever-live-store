import React, { useState } from "react";

const NewsletterBox = () => {
  const [email, setEmail] = useState("");

  const onSubmitHandler = (e) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <section className="text-center my-10">
      <p className="text-2xl font-medium text-gray-800">
        Subscribe now &amp; get 20% off
      </p>
      <p className="text-gray-400 mt-3 text-xs sm:text-sm">
        Join our mailing list for early access to new collections and exclusive offers.
      </p>

      <form
        onSubmit={onSubmitHandler}
        className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="w-full sm:flex-1 outline-none text-sm py-3"
        />
        <button
          type="submit"
          className="bg-black text-white text-xs px-8 py-4 tracking-wider cursor-pointer"
        >
          SUBSCRIBE
        </button>
      </form>
    </section>
  );
};

export default NewsletterBox;