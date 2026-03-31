import React from "react";
import { Link } from "react-router-dom";

const Sustainability = () => {
  return (
    <div className="bg-[#EDE6DD] py-20 px-4 sm:px-10 lg:px-24 text-[#1F2A24]">

      {/* ================= HERO ================= */}
      <section className="max-w-6xl mx-auto bg-[#F4EFE9] rounded-[30px] p-10 md:p-16 shadow-sm mb-16">
        
        <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">
          SUSTAINABILITY
        </p>

        <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-6">
          Responsible commerce should be understandable, practical, and built into the product journey.
        </h1>

        <p className="text-gray-600 max-w-3xl">
          One Planet Market approaches sustainability as an operating principle rather than a marketing layer. The platform is designed to support more informed sourcing, more transparent storytelling, and more durable consumption habits.
        </p>
      </section>

      {/* ================= 3 CARDS ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mb-16">

        {/* CARD 1 */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-8 shadow-sm">
          <h3 className="font-serif text-xl mb-3">Thoughtful sourcing</h3>
          <p className="text-gray-600">
            We encourage material choices and production approaches that reduce waste, protect ecosystems, and respect local knowledge.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-8 shadow-sm">
          <h3 className="font-serif text-xl mb-3">Transparency by design</h3>
          <p className="text-gray-600">
            Clear information helps customers choose products that align with their values and helps sellers communicate what responsible production looks like.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-[#F4EFE9] rounded-[24px] p-8 shadow-sm">
          <h3 className="font-serif text-xl mb-3">Longer-lasting value</h3>
          <p className="text-gray-600">
            We champion quality, repairability, and enduring craftsmanship over disposable consumption.
          </p>
        </div>

      </section>

      {/* ================= TWO CARDS ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-16">

        {/* OUR PERSPECTIVE */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif mb-4">
            Our perspective
          </h2>

          <p className="text-gray-600">
            Sustainability is strongest when it is paired with transparency and good design. Buyers need credible context. Producers need ways to communicate their choices clearly. Platforms need to reward substance, not just surface messaging.
          </p>
        </div>

        {/* WHAT IT MEANS */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif mb-4">
            What that means in practice
          </h2>

          <ul className="space-y-3 text-gray-600">
            <li>Highlighting product origin and material information where relevant.</li>
            <li>Encouraging stories that explain process, care, and production decisions.</li>
            <li>Supporting a buying culture that values quality and longevity.</li>
            <li>Creating visibility for businesses trying to grow responsibly.</li>
          </ul>
        </div>

      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-6xl mx-auto bg-gradient-to-r from-[#0F2A22] to-[#174e1f] rounded-[30px] p-10 md:p-16 text-white">

        <p className="text-sm tracking-[3px] text-[#E6C7A8] mb-4">
          TAKE THE NEXT STEP
        </p>

        <h2 className="text-2xl md:text-4xl font-serif leading-snug mb-6">
          Responsible growth needs better marketplace infrastructure.
        </h2>

        <p className="text-gray-300 max-w-2xl mb-8">
          One Planet Market is being designed for buyers and producers who want sustainability to be visible, credible, and actionable.
        </p>

        <div className="flex gap-4 flex-wrap">

          <Link to="/producerform">
            <button className="bg-[#C47A4A] px-6 py-3 rounded-full text-white font-medium">
              Connect with us
            </button>
          </Link>

          <Link to="/mission">
            <button className="bg-gray-300 text-[#1F2A24] px-6 py-3 rounded-full font-medium">
              Explore the mission
            </button>
          </Link>

        </div>

      </section>

    </div>
  );
};

export default Sustainability;