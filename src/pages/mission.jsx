import React from "react";
import { Link } from "react-router-dom";

const Mission = () => {
  return (
    <div className="bg-[#EDE6DD] py-20 px-4 sm:px-10 lg:px-24 text-[#1F2A24]">

      {/* ================= HERO / MISSION & VISION ================= */}
      <section className="max-w-6xl mx-auto bg-[#F4EFE9] rounded-[30px] p-10 md:p-16 shadow-sm mb-16">
        
        <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">
          MISSION & VISION
        </p>

        <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-6">
          Building the infrastructure for a fair, sustainable, and inclusive marketplace.
        </h1>

        <p className="text-gray-600 max-w-3xl">
          One Planet Market is driven by a simple conviction: talented makers and responsible producers should have a real path to global visibility, and consumers should have better tools to buy with intention.
        </p>
      </section>

      {/* ================= MISSION + VISION ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-16">

        {/* MISSION */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">MISSION</p>

          <h2 className="text-2xl md:text-3xl font-serif leading-snug mb-4">
            To create a global marketplace that connects underserved artisans, small producers, and sustainable manufacturers with conscious consumers.
          </h2>

          <p className="text-gray-600">
            We use technology to promote fair access, ethical trade, and environmental responsibility. The mission is practical as much as aspirational: build a platform that helps people find each other, trust each other, and grow together through better commerce.
          </p>
        </div>

        {/* VISION */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">VISION</p>

          <h2 className="text-2xl md:text-3xl font-serif leading-snug mb-4">
            To transform how products are sourced and sold by making global commerce more fair, transparent, and inclusive.
          </h2>

          <p className="text-gray-600">
            The long-term vision is a marketplace ecosystem where every creator has the opportunity to reach the world, where responsible production is easier to understand, and where economic growth can reinforce communities rather than extract from them.
          </p>
        </div>
      </section>

      {/* ================= CORE MESSAGE ================= */}
      <section className="max-w-6xl mx-auto bg-[#F4EFE9] rounded-[30px] p-10 md:p-16 shadow-sm mb-16">
        
        <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">
          CORE MESSAGE
        </p>

        <h2 className="text-2xl md:text-4xl font-serif leading-snug mb-6">
          Giving a voice to the voiceless through technology, sustainability, and fair access to global markets.
        </h2>

        <p className="text-gray-600 max-w-3xl">
          This message shapes the entire platform. It influences how stories are presented, how products are contextualized, and how market access is framed: not as charity, but as infrastructure for dignity, participation, and real opportunity.
        </p>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="max-w-6xl mx-auto bg-gradient-to-r from-[#0F2A22] to-[#174e1f] rounded-[30px] p-10 md:p-16 text-white">

        <p className="text-sm tracking-[3px] text-[#E6C7A8] mb-4">
          TAKE THE NEXT STEP
        </p>

        <h2 className="text-2xl md:text-4xl font-serif leading-snug mb-6">
          Turn mission into a marketplace experience people can believe in.
        </h2>

        <p className="text-gray-300 max-w-2xl mb-8">
          If your work intersects with responsible sourcing, ethical trade, or producer empowerment, One Planet Market is built to support that momentum.
        </p>

        <div className="flex gap-4 flex-wrap">

{/* Talk to the team → Producer Form */}
<a href="/producerform">
  <button className="bg-[#C47A4A] px-6 py-3 rounded-full text-white font-medium">
    Talk to the team
  </button>
</a>

{/* Meet the platform → Email */}
<a href="mailto:partnership@oneplanetmarket.com">
  <button className="bg-gray-300 text-[#1F2A24] px-6 py-3 rounded-full font-medium">
    Meet the platform
  </button>
</a>

</div>
      </section>

    </div>
  );
};

export default Mission;