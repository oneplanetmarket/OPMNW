import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-[#EDE6DD] py-20 px-4 sm:px-10 lg:px-24 text-[#1F2A24]">

      {/* ================= HERO ================= */}
      <section className="max-w-6xl mx-auto bg-[#F4EFE9] rounded-[30px] p-10 md:p-16 shadow-sm mb-16">
        
        <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">
          ABOUT
        </p>

        <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-6">
          A marketplace shaped by the belief that commerce can be both premium and principled.
        </h1>

        <p className="text-gray-600 max-w-3xl">
          One Planet Market exists to connect underserved artisans, small producers, and sustainable manufacturers with people who want to buy more intentionally. The company is rooted in the idea that technology should widen opportunity, not narrow it.
        </p>
      </section>

      {/* ================= STORY + DIFFERENCE ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-16">

        {/* OUR STORY */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif mb-4">
            Our story
          </h2>

          <p className="text-gray-600 mb-4">
            Too many talented makers remain invisible in the global economy because they lack access to distribution, visibility, or digital infrastructure. One Planet Market is being built to change that by creating a platform where values, quality, and context can travel with every product.
          </p>

          <p className="text-gray-600">
            The goal is not to imitate high-volume marketplaces. It is to create a more thoughtful model of trade, one that centers trust, story, fairness, and long-term sustainability.
          </p>
        </div>

        {/* WHAT MAKES IT DIFFERENT */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif mb-6">
            What makes it different
          </h2>

          <ul className="space-y-4 text-gray-600">
            <li>Products are supported by context, not stripped of it.</li>
            <li>Smaller producers are treated as strategic participants, not edge cases.</li>
            <li>Technology is used to increase visibility, transparency, and trust.</li>
            <li>Sustainability is embedded into decision-making, not used as surface branding.</li>
          </ul>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-6xl mx-auto bg-gradient-to-r from-[#0F2A22] to-[#174e1f] rounded-[30px] p-10 md:p-16 text-white">

        <p className="text-sm tracking-[3px] text-[#E6C7A8] mb-4">
          TAKE THE NEXT STEP
        </p>

        <h2 className="text-2xl md:text-4xl font-serif leading-snug mb-6">
          Build with a marketplace that puts values into the product experience.
        </h2>

        <p className="text-gray-300 max-w-2xl mb-8">
          One Planet Market is for organizations, producers, and buyers who want a better way to connect through commerce.
        </p>

        <div className="flex gap-4 flex-wrap">
          <Link to="mailto:partnership@oneplanetmarket.com">
            <button className="bg-[#C47A4A] px-6 py-3 rounded-full text-white font-medium">
              Get in touch
            </button>
          </Link>

          <Link to="/how-it-works">
            <button className="bg-gray-300 text-[#1F2A24] px-6 py-3 rounded-full font-medium">
              See how it works
            </button>
          </Link>
        </div>

      </section>

    </div>
  );
};

export default About;