import React from "react";
import { NavLink } from "react-router-dom";

const MainBanner = () => {
  return (
    <div className="bg-brand-cream">

      {/* ================= HERO ================= */}
      {/* Set padding-bottom to 1cm equivalent */}
      <section className="page-shell pt-28 !pb-12">
        <p className="text-xs tracking-[0.35em] text-brand-clay uppercase">
          Technology for fairer trade
        </p>

        <h1 className="mt-8 font-serif text-6xl leading-[1.05] text-brand-ink max-w-5xl sm:text-7xl">
          Giving a voice to the voiceless through global, responsible commerce.
        </h1>

        <p className="mt-8 text-lg text-brand-stone max-w-2xl leading-8">
          One Planet Market connects underserved artisans, small producers, and
          sustainable manufacturers with conscious consumers through a marketplace
          built for dignity, transparency, and long-term value.
        </p>

        <div className="mt-10 flex gap-4 flex-wrap">
          <a href="/producerform" className="button-primary">Start a conversation</a>
          <NavLink to="/how-it-works" className="button-secondary">
            Explore how it works
          </NavLink>
        </div>

        {/* Pills */}
        <div className="mt-16 flex flex-wrap gap-5">
          {[
            "Mission-led marketplace design",
            "Transparent, story-rich product journeys",
            "Built for inclusive and sustainable growth",
          ].map((item) => (
            <div key={item} className="px-6 py-3 rounded-full bg-brand-card text-brand-stone">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ================= FEATURE ================= */}
      {/* Reduced to !py-12 for ~1cm spacing */}
      <section className="page-shell section-spacing !py-12">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-[#16241e] to-[#2f463d] text-white p-12 shadow-xl">

          <div className="border border-white/10 rounded-2xl p-7 bg-white/5">
            <p className="text-xs tracking-widest text-brand-sand uppercase">
              Featured impact view
            </p>

            <h2 className="mt-6 text-3xl font-serif leading-snug">
              A marketplace where the product story matters as much as the product itself.
            </h2>

            <p className="mt-6 text-white/70 leading-7">
              From craft traditions to responsible manufacturing methods, every detail is designed
              to help buyers understand who made the product, how it was made, and why that matters.
            </p>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            <div className="border border-white/10 rounded-xl p-6 bg-white/5">
              <p className="text-xs uppercase text-brand-sand">Producer visibility</p>
              <p className="mt-4 text-white/70 text-sm leading-6">
                Rich profiles create space for makers to share process, place, and values without being flattened into anonymous listings.
              </p>
            </div>

            <div className="border border-white/10 rounded-xl p-6 bg-white/5">
              <p className="text-xs uppercase text-brand-sand">Conscious demand</p>
              <p className="mt-4 text-white/70 text-sm leading-6">
                Better context helps buyers choose quality, ethics, and durability over convenience-driven consumption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY ================= */}
      <section className="page-shell !py-12">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-clay">
          Why One Planet Market
        </p>

        <h2 className="mt-8 font-serif text-5xl text-brand-ink max-w-4xl leading-tight">
          A premium marketplace experience rooted in equity and responsibility.
        </h2>

        <p className="mt-8 text-brand-stone max-w-2xl leading-8">
          One Planet Market is designed for a new generation of commerce: one that values people, origin, craft, and environmental responsibility as part of the buying decision, not as an afterthought.
        </p>

        <div className="mt-14 grid lg:grid-cols-3 gap-8">
          {[
            {
              title: "Fair access",
              desc: "We believe market access should not depend on geography, privilege, or scale. The platform is designed to lower barriers for mission-aligned producers."
            },
            {
              title: "Human-centered commerce",
              desc: "Products are presented with the story of the people who make them, bringing dignity, traceability, and deeper connection back into buying."
            },
            {
              title: "Responsible growth",
              desc: "Growth only matters when it strengthens communities and reduces harm. We prioritize durable systems over short-term extraction."
            }
          ].map((item) => (
            <div key={item.title} className="glass-card p-6">
              <p className="text-xs uppercase text-brand-clay">Principle</p>
              <h3 className="mt-4 text-2xl text-brand-ink">{item.title}</h3>
              <p className="mt-4 text-brand-stone leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="page-shell !py-12">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-clay">
          How it works
        </p>

        <h2 className="mt-8 text-5xl font-serif text-brand-ink">
          A clear path from maker to market.
        </h2>

        <p className="mt-8 text-brand-stone max-w-2xl leading-8">
          The platform is built to create trust, visibility, and momentum for producers who deserve a broader audience.
        </p>

        <div className="mt-14 grid lg:grid-cols-4 gap-8">
          {[
            {
              title: "Discover purposeful makers",
              desc: "Artisans, community workshops, and responsible manufacturers share their products, methods, and values in one transparent marketplace."
            },
            {
              title: "Build trust through context",
              desc: "Every listing is designed to highlight origin, materials, production practices, and the people behind the work so buyers can choose with confidence."
            },
            {
              title: "Create fairer demand",
              desc: "Thoughtful technology helps buyers find aligned products while giving smaller producers access to visibility that is often out of reach."
            },
            {
              title: "Grow with accountability",
              desc: "The platform is built to support long-term relationships, transparent trade, and sustainable decisions from sourcing to delivery."
            }
          ].map((item, i) => (
            <div key={i} className="glass-card p-6">
              <div className="w-10 h-10 rounded-full bg-brand-ink text-white flex items-center justify-center">
                0{i + 1}
              </div>
              <h3 className="mt-5 text-xl text-brand-ink">{item.title}</h3>
              <p className="mt-4 text-brand-stone leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHY IT MATTERS ================= */}
      <section className="page-shell !py-12">
        <div className="rounded-[2rem] bg-brand-dark text-white p-12">
          <p className="text-xs uppercase text-brand-sand">Why it matters</p>

          <h2 className="mt-6 text-4xl font-serif max-w-4xl">
            When smaller producers are visible, commerce becomes more diverse, more resilient, and more humane.
          </h2>

          <p className="mt-6 text-white/70 max-w-3xl">
            The global marketplace often rewards scale over substance. One Planet Market is an alternative: a place where values, craftsmanship, and sustainable production can be seen clearly and chosen intentionally.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-8">
          {[
            {
              title: "Artisan-led stories",
              desc: "Profiles can spotlight craft traditions, production context, and values so each product feels connected to a real person and place."
            },
            {
              title: "Transparent product pages",
              desc: "Clear details about materials, sourcing, and fulfillment help consumers understand what they are buying and why it matters."
            },
            {
              title: "Technology with purpose",
              desc: "From discoverability to communication, the platform is shaped to serve producers and conscious customers without losing the human element."
            }
          ].map((item) => (
            <div key={item.title} className="glass-card p-6">
              <h3 className="text-xl text-brand-ink">{item.title}</h3>
              <p className="mt-4 text-brand-stone leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SUSTAINABILITY ================= */}
      <section className="page-shell !py-12">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-clay">
          Sustainability
        </p>

        <h2 className="mt-8 text-5xl font-serif text-brand-ink max-w-4xl">
          Environmental responsibility is part of the platform logic.
        </h2>

        <p className="mt-8 text-brand-stone max-w-2xl leading-8">
          We approach sustainability as a practical commitment: encourage better sourcing, communicate product context clearly, and support longer-lasting purchasing decisions.
        </p>

        <div className="mt-14 grid lg:grid-cols-3 gap-8">
          {[
            {
              title: "Thoughtful sourcing",
              desc: "We encourage material choices and production approaches that reduce waste, protect ecosystems, and respect local knowledge."
            },
            {
              title: "Transparency by design",
              desc: "Clear information helps customers choose products that align with their values and helps sellers communicate what responsible production looks like."
            },
            {
              title: "Longer-lasting value",
              desc: "We champion quality, repairability, and enduring craftsmanship over disposable consumption."
            }
          ].map((item) => (
            <div key={item.title} className="glass-card p-6">
              <h3 className="text-xl text-brand-ink">{item.title}</h3>
              <p className="mt-4 text-brand-stone leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="page-shell !py-12">
        <div className="rounded-[2rem] bg-brand-dark text-white p-14">
          <p className="text-xs uppercase text-brand-sand">
            Take the next step
          </p>

          <h2 className="mt-6 text-4xl font-serif max-w-3xl">
            Join the movement toward a fairer marketplace.
          </h2>

          <p className="mt-6 text-white/70 max-w-2xl">
            Whether you are building a mission-driven brand, supporting artisan communities, or looking for a more intentional way to source products, One Planet Market is built for meaningful partnership.
          </p>

          <div className="mt-8 flex gap-4 flex-wrap">
            <a href="mailto:partnership@oneplanetmarket.com" className="button-primary">
              Contact One Planet Market
            </a>

            <NavLink to="/mission" className="button-secondary">
              Learn about our mission
            </NavLink>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MainBanner;