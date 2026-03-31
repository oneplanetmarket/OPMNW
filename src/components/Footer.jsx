import { footerLinks } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-24 bg-gradient-to-r from-[#0F2A22] via-[#163D2F] to-[#0F2A22] text-white">

      <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">

        {/* TOP CONTENT */}
        <div className="flex flex-col md:flex-row justify-between gap-16">

          {/* LEFT SECTION */}
          <div className="max-w-xl">
            <p className="text-xs tracking-[4px] text-[#C47A4A] mb-4">
              ONE PLANET MARKET
            </p>

            <h2 className="text-3xl md:text-4xl font-serif leading-snug text-white">
              Building a more inclusive marketplace <br />
              for makers, buyers, and the planet.
            </h2>

            <p className="mt-6 text-gray-300 max-w-md">
              A mission-driven marketplace connecting underserved artisans, small
              producers, and sustainable manufacturers with conscious consumers.
            </p>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex flex-col md:flex-row gap-16">

            {/* NAVIGATION */}
            <div>
              <p className="text-xs tracking-[4px] text-[#C47A4A] mb-4">
                NAVIGATION
              </p>

              <ul className="space-y-3 text-gray-300">
                {footerLinks[0].links.map((link, index) => (
                  <li key={index}>
                    <a href={link.url} className="hover:text-white transition">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <p className="text-xs tracking-[4px] text-[#C47A4A] mb-4">
                CONTACT
              </p>

              <p className="text-gray-300 max-w-xs mb-4">
                For partnerships, product inquiries, and early access conversations.
              </p>

              <p className="text-gray-300 mb-3">
                partnership@oneplanetmarket.com
              </p>

              <a
                href="mailto:partnership@oneplanetmarket.com"
                className="text-[#C47A4A] hover:underline"
              >
                Reach out
              </a>
            </div>

          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-16 pt-6 text-center text-sm text-gray-400 tracking-wide">
          © 2026 ONE PLANET MARKET. DESIGNED FOR RESPONSIBLE GROWTH.
        </div>

      </div>
    </footer>
  );
};

export default Footer;