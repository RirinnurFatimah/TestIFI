const Footer = () => {
  return (
    <footer className="bg-slate-900 text-blue-100 pt-20 pb-8">
      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              CallBridge
            </h2>
            <p className="text-sm leading-relaxed text-blue-200">
              Delivering strategic business communication solutions to boost growth and engagement.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Navigasi
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-blue-200">
              <li>Konsultasi Bisnis</li>
              <li>Manajemen Media Sosial</li>
              <li>Digital Marketing</li>
              <li>Branding & Design</li>
              <li>Telemarketing Strategis</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Contatc Us
            </h3>
            <ul className="space-y-3 text-sm text-blue-200">
              <li>📍 Indonesia</li>
              <li>📧 CallBridge@gmail.com</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-blue-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-blue-300 text-center md:text-left">
            © {new Date().getFullYear()} CallBridge. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
