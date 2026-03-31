import React from "react";
import { Link } from "react-router-dom";

const ForArtisans = () => {
  return (
    <div className="bg-[#EDE6DD] py-20 px-4 sm:px-10 lg:px-24 text-[#1F2A24]">

      {/* ================= HERO ================= */}
      <section className="max-w-6xl mx-auto bg-[#F4EFE9] rounded-[30px] p-10 md:p-16 shadow-sm mb-16">
        
        <p className="text-sm tracking-[3px] text-[#C47A4A] mb-4">
          FOR ARTISANS
        </p>

        <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-6">
          A platform designed to help makers be seen for the quality, story, and values behind their work.
        </h1>

        <p className="text-gray-600 max-w-3xl">
          One Planet Market is intended to support artisans, small producers, and responsible manufacturers who need broader visibility without losing the identity and integrity of what they make.
        </p>
      </section>

      {/* ================= TWO CARDS ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-16">

        {/* WHAT PLATFORM PROVIDES */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif mb-6">
            What the platform aims to provide
          </h2>

          <ul className="space-y-4 text-gray-600">
            <li>Space to communicate your product story, process, and materials clearly.</li>
            <li>More visibility with buyers looking for ethical and thoughtfully made goods.</li>
            <li>A marketplace experience that values context, not just price competition.</li>
            <li>Technology that helps your work travel farther without becoming generic.</li>
          </ul>
        </div>

        {/* WHAT WE BELIEVE */}
        <div className="bg-[#F4EFE9] rounded-[30px] p-10 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif mb-6">
            What we believe
          </h2>

          <p className="text-gray-600 mb-4">
            Artisans and smaller producers should not have to choose between growth and identity. The best marketplace infrastructure preserves what makes each maker distinct while opening a path to broader opportunity.
          </p>

          <p className="text-gray-600">
            One Planet Market is being built to respect craft, support fairer access, and create better conditions for long-term relationships with aligned buyers.
          </p>
        </div>

      </section>

      {/* ================= EARLY PARTNERSHIP ================= */}
      <section className="max-w-6xl mx-auto bg-gradient-to-r from-[#0F2A22] to-[#174e1f] rounded-[30px] p-10 md:p-16 text-white mb-16">

        <p className="text-sm tracking-[3px] text-[#E6C7A8] mb-4">
          EARLY PARTNERSHIP FOCUS
        </p>

        <h2 className="text-2xl md:text-4xl font-serif leading-snug mb-6">
          We are especially interested in working with producers who care about quality, transparency, and responsible growth.
        </h2>

        <p className="text-gray-300 max-w-3xl">
          That can include artisan cooperatives, independent workshops, community-rooted brands, and sustainable manufacturers looking for a marketplace environment that better reflects their values.
        </p>

      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-6xl mx-auto bg-gradient-to-r from-[#0F2A22] to-[#174e1f] rounded-[30px] p-10 md:p-16 text-white">

        <p className="text-sm tracking-[3px] text-[#E6C7A8] mb-4">
          TAKE THE NEXT STEP
        </p>

        <h2 className="text-2xl md:text-4xl font-serif leading-snug mb-6">
          If you make with care, we want to hear your story.
        </h2>

        <p className="text-gray-300 max-w-2xl mb-8">
          Share what you create, how you produce, and what kind of market access would make the biggest difference for your growth.
        </p>

        <div className="flex gap-4 flex-wrap">

          <Link to="/producerform">
            <button className="bg-[#C47A4A] px-6 py-3 rounded-full text-white font-medium">
              Contact One Planet Market
            </button>
          </Link>

          <Link to="/sustainability">
            <button className="bg-gray-300 text-[#1F2A24] px-6 py-3 rounded-full font-medium">
              Read our sustainability approach
            </button>
          </Link>

        </div>

      </section>

    </div>
  );
};

export default ForArtisans;