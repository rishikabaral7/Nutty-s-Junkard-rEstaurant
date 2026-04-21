import React, { useEffect } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import hero from "../assets/image.avif";

const Contact = () => {
  useEffect(() => {
    const revealTargets = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 },
    );

    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="bg-[#0b0b0b] text-white font-sans">
      {/* HERO */}
      <div
        className="h-[65vh] bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${hero})` }}>
        <div className="absolute inset-0 bg-black/70"></div>
        <h1
          className="relative text-5xl md:text-8xl font-bold tracking-widest text-[#f5f4e6]"
          style={{ fontFamily: "Poppins, sans-serif" }}>
          CONTACT
        </h1>
      </div>

      {/* CONTACT SECTION */}
      <div className="scroll-reveal max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6 py-24">
        {/* LEFT */}
        <div className="space-y-6">
          <p className="text-xs tracking-[0.3em] text-yellow-300 uppercase">
            KEEP CLOSE
          </p>

          <h2
            className="text-5xl font-semibold text-[#f5f4e6]"
            style={{ fontFamily: "Poppins, sans-serif" }}>
            Get In Touch
          </h2>

          <p
            className="text-gray-400 text-lg leading-8 max-w-md"
            style={{ fontFamily: "Poppins, sans-serif" }}>
            Have questions or want to make a reservation? Reach out to us and
            we’ll respond as soon as possible.
          </p>

          {/* INFO GRID */}
          <div
            className="grid grid-cols-2 gap-8 pt-6 text-lg text-gray-300"
            style={{ fontFamily: "Poppins, sans-serif" }}>
            <div className="flex gap-5 items-center">
              <MapPin className="w-8 h-8 text-yellow-300 shrink-0" />
              <div>
                <p className="font-medium text-white mb-1 text-lg">Location</p>
                <span className="text-lg">   <a
    href="https://maps.app.goo.gl/xY9wpaAAzdBexPpr8"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:underline"
  >
    6717 204th St NE, Arlington, United States
  </a>
</span>
              </div>
            </div>

            <div className="flex gap-5 items-center">
              <Phone className="w-8 h-8 text-yellow-300 shrink-0" />
              <div>
                <p className="font-medium text-white mb-1 text-lg">Phone</p>
                <span className="text-lg">  <a
    href="tel:+16155550123"
    className="hover:underline"
  >
    (360)-403-7538
  </a></span>
              </div>
            </div>

            <div className="flex gap-5 items-center">
              <Mail className="w-8 h-8 text-yellow-300 shrink-0" />
              <div>
                <p className="font-medium text-white mb-1 text-lg">Email</p>
                <span className="text-lg"><a
  href="mailto:hello@nuttysjunkyard.com?subject=Order Inquiry&body=Hi, I’d like to ask about..."
  className="hover:underline"
>
  hello@nuttysjunkyard.com
</a></span>
              </div>
            </div>

            <div className="flex gap-5 items-start md:items-center">
              <Clock className="w-8 h-8 text-yellow-300 shrink-0" />
              <div>
                <p className="font-medium text-white mb-1 text-lg">
                  Opening Hours
                </p>
                <span className="text-lg block">Tuesday - Sunday</span>
                <span className="text-lg block">10:00 AM – 10:00 PM</span>
                <span className="text-lg block">Monday: Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="space-y-8">
          <div>
            <h2
              className="text-4xl font-semibold mb-4 text-[#f5f4e6]"
              style={{ fontFamily: "Poppins, sans-serif" }}>
              Your Details
            </h2>
            <p
              className="text-gray-400 text-lg leading-8"
              style={{ fontFamily: "Poppins, sans-serif" }}>
              Let us know your contact information and we'll get back to you as
              soon as possible.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Input placeholder="Name*" />
              <Input placeholder="Email Address*" />
            </div>

            <Input placeholder="Subject*" />

            <textarea
              placeholder="Comments / Questions*"
              className="w-full bg-[#111] border border-white/10 p-4 text-sm outline-none focus:border-[#c9a16e] transition"
              rows="5"
            />

           <button
              type="submit"
              className="mt-4 rounded-2xl border border-yellow-400 text-yellow-400 px-10 py-3 tracking-widest hover:bg-yellow-400 hover:text-white transition">
              CONTACT US
            </button>
          </form>
        </div>
      </div>

      {/* MAP */}
      <div className="scroll-reveal max-w-full mx-auto  pb-24">
        <div className="mt-12 overflow-hidden ">
          <iframe
            title="Restaurant location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2660.322588458505!2d-122.14255052357449!3d48.18113577124835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54854fea7eb48af1%3A0x317fde42b48dd3bd!2s6717%20204th%20St%20NE%2C%20Arlington%2C%20WA%2098223%2C%20USA!5e0!3m2!1sen!2snp!4v1776623324254!5m2!1sen!2snp"
            className="w-full h-[450px]"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;

/* INPUT */
const Input = ({ placeholder }) => (
  <input
    type="text"
    placeholder={placeholder}
    className="w-full bg-[#111] border border-white/10 p-4 text-sm outline-none focus:border-yellow-300 transition"
  />
);
