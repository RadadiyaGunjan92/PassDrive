
const Footer = () => {
  return (
    <footer className="bg-racing-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3 lg:px-8">

        <div>
          <a href="#home" className="text-2xl font-bold">
            Pass<span className="text-yellow-400">Drive</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-300">
            Learn to drive with confidence. Professional driving lessons
            designed to help you become a safe and responsible driver.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li><a href="#home" className="hover:text-yellow-400">Home</a></li>
            <li><a href="#packages" className="hover:text-yellow-400">Our Packages</a></li>
            <li><a href="#about" className="hover:text-yellow-400">About Us</a></li>
            <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">Get In Touch</h3>
          <div className="space-y-3 text-sm text-gray-300">
            <p>Phone: <a href="tel:02033717755" className="hover:text-yellow-400">020 3371 7755</a></p>
            <p>Email: info@passdrive.co.uk</p>
            <p>Driving Lessons Across the UK</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 px-5 py-5 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} PassDrive. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
