import React, { useEffect } from "react";

const Career = ({ animationsEnabled }) => {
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
    <div className="bg-[#050405] text-white section-spacing">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#111010]">
        <div className="absolute inset-0 bg-[url('/career-hero.jpg')] bg-cover bg-center opacity-25"></div>
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/40 to-transparent"></div>

        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:px-8">
          <p className="text-sm uppercase tracking-[0.35em] text-yellow-300">
            Careers
          </p>
          <h1
            className="mt-4 text-4xl font-extrabold tracking-tight text-[#f5f4e6] sm:text-5xl"
            style={{ fontFamily: "Poppins, sans-serif" }}>
            Join the Nutty's Junkyard team
          </h1>
        </div>
      </section>

      {/* MAIN */}
      <main className="scroll-reveal mx-auto max-w-6xl px-6 py-24 sm:px-8">
        <aside className="rounded-4xl border border-white/10 bg-[#14161c] p-12 shadow-[0_30px_80px_rgba(0,0,0,0.2)]">
          {/* HEADER BOX */}
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.35em] text-yellow-300">
              We are hiring
            </p>
            <h3
              className="mt-3 text-2xl font-extrabold text-[#f5f4e6]"
              style={{ fontFamily: "Poppins, sans-serif" }}>
              Apply below to become a part of our awesome team
            </h3>
          </div>

          {/* TEXT */}
          <div className="mt-10 space-y-6">
            <p
              className="text-gray-300 text-base leading-8"
              style={{ fontFamily: "Poppins, sans-serif" }}>
              We are hiring! Apply below to become a part of our awesome team
              and we'll get back to you ASAP!
            </p>
            <p
              className="text-gray-300 text-base leading-8"
              style={{ fontFamily: "Poppins, sans-serif" }}>
              Alternatively if you have questions you can call us at{" "}
              <span className="font-semibold text-white">(360) 403-7538</span>
            </p>
          </div>

          {/* FORM */}
          <form className="mt-12 space-y-8">
            {/* NAME */}
            <div className="grid md:grid-cols-2 gap-8">
              <FloatingInput label="First Name" />
              <FloatingInput label="Last Name" />
            </div>

            {/* CONTACT */}
            <div className="grid md:grid-cols-2 gap-8">
              <FloatingInput label="Phone" type="tel" />
              <FloatingInput label="Email" type="email" />
            </div>

            {/* MESSAGE */}
            <FloatingTextarea label="Tell us about yourself..." />

            {/* FILE */}
            <div className="flex items-center justify-between border border-white/20 rounded-xl px-4 py-3 text-gray-400">
              <span>Upload CV</span>
              <input type="file" className="text-sm" />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="mt-4 border border-yellow-400 text-yellow-400 px-10 py-3 tracking-widest hover:bg-yellow-400 hover:text-white transition">
              APPLY NOW
            </button>
          </form>
        </aside>
      </main>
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

/* ================= FLOATING INPUT ================= */
const FloatingInput = ({ label, type = "text" }) => (
  <div className="relative w-full">
    <input
      type={type}
      required
      placeholder=" "
      className="peer w-full bg-transparent border border-white/20 rounded-xl px-4 pt-5 pb-2 text-white outline-none focus:border-yellow-300 transition"
    />

    <label
      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all pointer-events-none
      peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base
      peer-focus:top-2 peer-focus:text-xs peer-focus:text-yellow-300
      peer-valid:top-2 peer-valid:text-xs bg-[#14161c] px-1">
      {label}
    </label>
  </div>
);

/* ================= FLOATING TEXTAREA ================= */
const FloatingTextarea = ({ label }) => (
  <div className="relative">
    <textarea
      required
      rows="4"
      placeholder=" "
      className="peer w-full bg-transparent border border-white/20 rounded-xl px-4 pt-5 pb-2 text-white outline-none focus:border-yellow-300 transition resize-none"
    />

    <label
      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all pointer-events-none
      peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base
      peer-focus:top-2 peer-focus:text-xs peer-focus:text-yellow-300
      peer-valid:top-2 peer-valid:text-xs bg-[#14161c] px-1">
      {label}
    </label>
  </div>
);

export default Career;
