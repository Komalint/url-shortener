import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className=" bg-stone-950 text-[#D4AF37] py-5 mt-16  ">
      <div className=" px-6 grid grid-cols-4 justify-evenly gap-6 ">
        


        {/* Quick Links */}
        <Link to="/" className="">
            <img src="/logo-remove-bg.png" className=' h-22' alt="logo" />
        </Link>

        {/* Brand / About */}
        <div className=" col-span-2">
          <h2 className="text-lg font-extrabold ">Smarter Links, Stronger Connections.</h2>
          <p className="mt-3 text-sm  font-extralight">
            “BrevIt makes sharing effortless by transforming long, messy links into clean and memorable ones.
Share with confidence, track with ease, and keep your connections smarter.”
          </p>
        </div>
        

        {/* Social Links */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-bold  text-center">Follow Us</h3>
          <div className=" grid grid-cols-3 mt-6 items-center space-x-4 pl-3">
            <a href="https://github.com" target="_blank" rel="noreferrer" className=" text-[#D4AF37] hover:text-[#f6c935]">
              <FaGithub  size={30} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:text-[#f6c935]">
              <FaLinkedin size={30} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:text-[#f6c935]">
              <FaSquareXTwitter size={30} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className=" border-t-1 border-amber-400 text-[#D4AF37] mt-8 pt-6 text-center text-sm font-extralight">
        © {new Date().getFullYear()} YourApp. All rights reserved.
      </div>
    </footer>
  );
}
