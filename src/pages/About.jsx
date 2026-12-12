import React from "react";
import NewsletterBox from "../components/NewsletterBox";

const FALLBACK_ABOUT =
  "https://placehold.co/800x600/f3f4f6/374151?text=About+Forever";

const whyChooseItems = [
  {
    title: "Quality Assurance:",
    desc: "We carefully select and inspect every fabric, stitch, and finish so each piece meets everyday durability and comfort standards.",
  },
  {
    title: "Convenience:",
    desc: "With our user-friendly interface, clear sizing, and streamlined checkout process, shopping from home is effortless.",
  },
  {
    title: "Exceptional Customer Service:",
    desc: "Our dedicated support team is always ready to help with sizing guidance, order updates, exchanges, and quick resolutions.",
  },
];

const storeStats = [
  { value: "25K+", label: "Happy Shoppers" },
  { value: "120+", label: "Curated Styles" },
  { value: "24/7", label: "Customer Care" },
  { value: "7 Days", label: "Easy Returns" },
];

const About = () => {
  return (
    <div>
      {/* Top Heading */}
      <div className="text-center text-2xl pt-8 border-t">
        <div className="inline-flex gap-2 items-center">
          <p className="text-gray-500">
            ABOUT <span className="text-gray-700 font-medium">US</span>
          </p>
          <span className="w-8 sm:w-12 h-[1.5px] bg-gray-700"></span>
        </div>
      </div>

      {/* Main About Section */}
      <div className="my-10 flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:max-w-[450px] bg-gray-100 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80"
            alt="Forever fashion rack"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_ABOUT;
            }}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-5 md:w-2/4 text-sm text-gray-600 leading-relaxed">
          <p>
            Forever was born out of a passion for innovation and a desire to
            revolutionize the way people shop online. Our journey began with a
            simple idea: to provide a platform where customers can easily
            discover, explore, and purchase a wide range of products from the
            comfort of their homes.
          </p>

          <p>
            Since our inception, we&apos;ve worked tirelessly to curate a
            diverse selection of high-quality products that cater to every taste
            and preference. From everyday essentials and seasonal wear to modern
            wardrobe staples, we offer a collection built for reliability and
            style.
          </p>

          <b className="text-gray-800 text-base">Our Mission</b>

          <p>
            Our mission at Forever is to empower customers with choice,
            convenience, and confidence. We&apos;re dedicated to providing a
            seamless shopping experience that exceeds expectations, from
            browsing and ordering to delivery and beyond.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="text-xl sm:text-2xl py-4 mt-6">
        <div className="inline-flex gap-2 items-center">
          <p className="text-gray-500">
            WHY <span className="text-gray-700 font-medium">CHOOSE US</span>
          </p>
          <span className="w-8 sm:w-12 h-[1.5px] bg-gray-700"></span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-14 border border-gray-200">
        {whyChooseItems.map((box, index) => (
          <div
            key={box.title}
            className={`px-8 sm:px-12 py-8 sm:py-14 flex flex-col gap-4 flex-1 ${
              index < whyChooseItems.length - 1
                ? "border-b md:border-b-0 md:border-r border-gray-200"
                : ""
            }`}
          >
            <b className="text-gray-800">{box.title}</b>
            <p className="text-gray-600 leading-relaxed">{box.desc}</p>
          </div>
        ))}
      </div>

      {/* Store Highlights / Stats Section */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border border-gray-200 bg-gray-50 py-8 px-6 text-center mb-14">
        {storeStats.map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl sm:text-3xl font-semibold text-gray-900">
              {stat.value}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Newsletter Section */}
      <NewsletterBox />
    </div>
  );
};

export default About;