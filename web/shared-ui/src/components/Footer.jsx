
const Footer = () => {
  return (
    <footer className="bg-racing-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-3 lg:px-8">

        {/* Brand */}
        <div>
          <a href="#home" className="text-2xl font-extrabold tracking-tight">
            Pass<span className="text-gold">Drive</span>
          </a>

          <p className="mt-5 max-w-sm text-sm leading-7 text-gray-300">
            Learn to drive with confidence. Professional driving lessons
            designed to help you become a safe and responsible driver.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm text-gray-300">
            <li>
              <a href="#home" className="transition hover:text-gold">
                Home
              </a>
            </li>

            <li>
              <a href="#packages" className="transition hover:text-gold">
                Our Packages
              </a>
            </li>

            <li>
              <a href="#about" className="transition hover:text-gold">
                About Us
              </a>
            </li>

            <li>
              <a href="#contact" className="transition hover:text-gold">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Get In Touch
          </h3>

          <div className="space-y-4 text-sm text-gray-300">
            <p>
              <span className="font-semibold text-white">Phone:</span>{" "}
              <a
                href="tel:02033717755"
                className="transition hover:text-gold"
              >
                020 3371 7755
              </a>
            </p>

            <p>
              <span className="font-semibold text-white">Email:</span>{" "}
              info@passdrive.co.uk
            </p>

            <p>
              Driving Lessons Across the UK
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/15 px-5 py-6 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} PassDrive. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
