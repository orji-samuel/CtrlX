
import { Link } from "react-router-dom";
import logoblack from "../assets/logoblack.png";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#080808] px-6 pb-8 pt-20 text-white">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-14 pb-20 md:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logoblack}
                alt="Ctrl X"
                className="h-12 w-12 object-contain"
              />
              <span className="text-3xl font-bold tracking-tight">
                CTRL<span className="text-neutral-500">X</span>
              </span>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-neutral-500">
              An independent technology company building digital
              products that solve real-world problems.
              Turning ideas into products.
            </p>
          </div>

          <div>
            <h3 className="mb-7 text-xs uppercase tracking-[0.25em] text-neutral-500">
              Explore
            </h3>

            <div className="flex flex-col gap-5 text-sm text-neutral-400">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/about" className="hover:text-white">About Us</Link>
              <Link to="/services" className="hover:text-white">What We Do</Link>
              <Link to="/products" className="hover:text-white">Our Products</Link>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-7 text-xs uppercase tracking-[0.25em] text-neutral-500">
              Connect
            </h3>

            <div className="flex flex-col gap-5 text-sm text-neutral-400">
              <Link to="/contact" className="hover:text-white">
                Get in touch ↗
              </Link>
              <span>Facebook</span>
              <span>Instagram</span>
              <span>TikTok</span>
              <span>X / Twitter</span>
            </div>
          </div>

        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-8 text-xs text-neutral-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Ctrl X. All rights reserved.</p>
          <p>Turning ideas into products.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
