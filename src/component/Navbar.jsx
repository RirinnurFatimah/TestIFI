import { useEffect, useState } from "react";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const [scroll, setScroll] = useState(false);

  const handleClick = () => {
    setShow(!show);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5) {
        setScroll(true);
        setShow(false);
      } else {
        setScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollActive = scroll
    ? "py-5 bg-white shadow"
    : "py-5 bg-white";

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all ${scrollActive}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
          CallBridge
        </h1>

        <ul className="hidden lg:flex items-center gap-8 font-semibold text-gray-700">
          <li>
            <a href="#home" className="hover:text-slate-500 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-slate-500 transition">
              About
            </a>
          </li>
          <li>
            <a href="#services" className="hover:text-slate-500 transition">
              Services
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="bg-slate-500 text-white px-5 py-2 rounded-full hover:bg-slate-600 transition"
            >
              Contact
            </a>
          </li>
        </ul>

        <div className="lg:hidden">
          <button onClick={handleClick} className="text-3xl">
            ☰
          </button>
        </div>

        <div
        className={`absolute top-full left-0 w-full bg-white shadow-lg p-6 lg:hidden transition-all duration-300 overflow-hidden ${
            show ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        >
        <ul className="flex flex-col gap-6 font-semibold text-gray-700">
            <li>
            <a href="#home" onClick={() => setShow(false)}>Home</a>
            </li>
            <li>
            <a href="#about" onClick={() => setShow(false)}>About</a>
            </li>
            <li>
            <a href="#services" onClick={() => setShow(false)}>Services</a>
            </li>
            <li>
            <a href="#contact" onClick={() => setShow(false)}>Contact</a>
            </li>
        </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
