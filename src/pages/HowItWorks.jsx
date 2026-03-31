import React from "react";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  return (
    <div className="bg-[#EDE6DD] py-20 px-4 sm:px-10 lg:px-24 text-[#1F2A24]">

      {/* ================= HERO ================= */}
      <section className="max-w-6xl mx-auto bg-[#F4EFE9] rounded-[30px] p-10 md:p-16 shadow-sm mb-16">
        
        <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">
          HOW IT WORKS
        </p>

        <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-6">
          A marketplace flow designed for trust, discovery, and responsible growth.
        </h1>

        <p className="text-gray-600 max-w-3xl">
          One Planet Market uses a clear, human-centered structure to connect producers with conscious buyers while preserving the story, values, and sourcing context behind each product.
        </p>
      </section>

      {/* ================= STEPS ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">

        {/* STEP 1 */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-6 shadow-sm">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0F2A22] text-white text-sm mb-4">
            01
          </div>
          <h3 className="font-serif text-lg mb-2">
            Discover purposeful makers
          </h3>
          <p className="text-gray-600 text-sm">
            Artisans, community workshops, and responsible manufacturers share their products, methods, and values in one transparent marketplace.
          </p>
        </div>

        {/* STEP 2 */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-6 shadow-sm">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0F2A22] text-white text-sm mb-4">
            02
          </div>
          <h3 className="font-serif text-lg mb-2">
            Build trust through context
          </h3>
          <p className="text-gray-600 text-sm">
            Every listing is designed to highlight origin, materials, production practices, and the people behind the work so buyers can choose with confidence.
          </p>
        </div>

        {/* STEP 3 */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-6 shadow-sm">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0F2A22] text-white text-sm mb-4">
            03
          </div>
          <h3 className="font-serif text-lg mb-2">
            Create fairer demand
          </h3>
          <p className="text-gray-600 text-sm">
            Thoughtful technology helps buyers find aligned products while giving smaller producers access to visibility that is often out of reach.
          </p>
        </div>

        {/* STEP 4 */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-6 shadow-sm">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0F2A22] text-white text-sm mb-4">
            04
          </div>
          <h3 className="font-serif text-lg mb-2">
            Grow with accountability
          </h3>
          <p className="text-gray-600 text-sm">
            The platform is built to support long-term relationships, transparent trade, and sustainable decisions from sourcing to delivery.
          </p>
        </div>

      </section>

      {/* ================= FOR SECTION ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mb-16">

        {/* FOR BUYERS */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-8 shadow-sm">
          <h3 className="font-serif text-xl mb-3">For buyers</h3>
          <p className="text-gray-600">
            Buyers can explore products with clearer information about origin, materials, and values, helping them make purchases that reflect both taste and principle.
          </p>
        </div>

        {/* FOR PRODUCERS */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-8 shadow-sm">
          <h3 className="font-serif text-xl mb-3">For producers</h3>
          <p className="text-gray-600">
            Producers gain a structured place to present what they make, how they work, and what makes their products distinct without being reduced to a commodity listing.
          </p>
        </div>

        {/* FOR ECOSYSTEM */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-8 shadow-sm">
          <h3 className="font-serif text-xl mb-3">For the ecosystem</h3>
          <p className="text-gray-600">
            Better information and fairer visibility create healthier demand signals, supporting a marketplace culture that values quality, accountability, and inclusion.
          </p>
        </div>

      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-6xl mx-auto bg-gradient-to-r from-[#0F2A22] to-[#174e1f] rounded-[30px] p-10 md:p-16 text-white">

        <p className="text-sm tracking-[3px] text-[#E6C7A8] mb-4">
          TAKE THE NEXT STEP
        </p>

        <h2 className="text-2xl md:text-4xl font-serif leading-snug mb-6">
          See whether One Planet Market fits your products, partnership, or sourcing goals.
        </h2>

        <p className="text-gray-300 max-w-2xl mb-8">
          The platform is being shaped for organizations and buyers who want a more transparent and values-aligned path to market.
        </p>

        <div className="flex gap-4 flex-wrap">
          
          <Link to="/producerform">
            <button className="bg-[#C47A4A] px-6 py-3 rounded-full text-white font-medium">
              Start the conversation
            </button>
          </Link>

          <Link to="/for-artisans">
            <button className="bg-gray-300 text-[#1F2A24] px-6 py-3 rounded-full font-medium">
              Read for artisans
            </button>
          </Link>

        </div>

      </section>

    </div>
  );
};

export default HowItWorks;