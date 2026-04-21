import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import logo from "../assets/logo.png";
import uberimg from "../assets/noBg/ubereats.png";
const Footer = () => {
  return (
    <footer className="bg-[#050405] border-t border-white/10 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr_1fr]">
          <div className="space-y-6">
            <img
              src={logo}
              loading="lazy"
              alt="Nutty's Junkyard logo"
              className="h-20 w-auto object-contain"
            />
            <div>
              <p className="text-3xl font-extrabold text-[#f5f4e6] tracking-tight">
                Nutty's Junkyard
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
                Burgers, fries, and shakes with a junkyard soul. Grilled hot,
                stacked high, and made to satisfy every craving.{" "}
              </p>
            </div>
            <div className="grid gap-2 text-sm text-gray-400">
              <p>Tuesday - Sunday: 10:00 AM – 10:00 PM</p>
              <p>Monday: Closed</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-300">
              Explore
            </p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              <li>
                <Link
                  to="/"
                  className="transition duration-300 hover:text-yellow-300 hover:scale-105 inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="transition duration-300 hover:text-yellow-300 hover:scale-105 inline-block">
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition duration-300 hover:text-yellow-300 hover:scale-105 inline-block">
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition duration-300 hover:text-yellow-300 hover:scale-105 inline-block">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/career"
                  className="transition duration-300 hover:text-yellow-300 hover:scale-105 inline-block">
                  Career
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-300">
              Contact
            </p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
           <p className="transition hover:text-yellow-300 flex items-center gap-2">
  <FaMapMarkerAlt className="h-4 w-4" />
  <a
    href="https://maps.app.goo.gl/xY9wpaAAzdBexPpr8"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:underline"
  >
    6717 204th St NE, Arlington, United States
  </a>
</p>
           <p className="transition hover:text-yellow-300 cursor-pointer flex items-center gap-2">
  <FaEnvelope className="h-4 w-4" />
<a
  href="mailto:hello@nuttysjunkyard.com?subject=Order Inquiry&body=Hi, I’d like to ask about..."
  className="hover:underline"
>
  hello@nuttysjunkyard.com
</a>
</p>
            <p className="transition hover:text-yellow-300 cursor-pointer flex items-center gap-2">
  <FaPhone className="h-4 w-4" />
  <a
    href="tel:+16155550123"
    className="hover:underline"
  >
    (360)-403-7538
  </a>
</p>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-300">
              Order Online With
            </p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              <a
                href="https://www.ubereats.com/store/nuttys-junkyard-grill/Uac-GuE-V7yGKUL9PKYi3Q?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMk51dHR5cyUyMGp1bmt5YXJkJTIwR3JpbGwlMjIlMkMlMjJyZWZlcmVuY2UlMjIlM0ElMjJDaElKLS1FdWZ1cFBoVlFSclNBS21ZVU9vNWMlMjIlMkMlMjJyZWZlcmVuY2VUeXBlJTIyJTNBJTIyZ29vZ2xlX3BsYWNlcyUyMiUyQyUyMmxhdGl0dWRlJTIyJTNBNDguMTgxMDk5JTJDJTIybG9uZ2l0dWRlJTIyJTNBLTEyMi4xMzk5MjM3OTk5OTk5OSU3RA%3D%3D&ps=1"
                target="_blank"
                rel="noopener noreferrer">
                <img
                  src={uberimg}
                  alt="Uber Eats"
                  className="h-10 w-auto object-contain bg-white transition duration-300 hover:scale-110 hover:opacity-80 cursor-pointer"
                />
              </a>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-300">
              Follow Us On{" "}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              <li>
                <a
                  href="https://www.instagram.com/nuttysjunkyard/"        target="_blank"
                rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium transition duration-300 hover:text-yellow-300 "
                  aria-label="Instagram">
                  <FaInstagram className="h-7 w-7" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-sm text-gray-500 sm:flex sm:items-center items-center justify-center">
          <p>
            © {new Date().getFullYear()} Nutty's Junkyard Grill. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
