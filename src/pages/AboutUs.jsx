import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import heroArea from "../assets/aboutus.webp";
import aboutImage from "../assets/about.webp";
import gallery1 from "../assets/gallery/1.jpg";
import gallery2 from "../assets/gallery/2.jpg";
import gallery3 from "../assets/gallery/3.jpg";
import gallery4 from "../assets/gallery/4.jpg";
import gallery5 from "../assets/gallery/5.jpg";
import gallery6 from "../assets/gallery/6.jpg";
import gallery7 from "../assets/gallery/7.jpg";
import onlineImg from "../assets/noBg/online.png";
import ubereatsImg from "../assets/noBg/ubereats.png";

const AboutUs = ({ animationsEnabled }) => {
  const yearsExperience = new Date().getFullYear() - 2013;
  const [experienceCount, setExperienceCount] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    { id: 1, image: gallery1, alt: "Gallery image 1" },
    { id: 2, image: gallery2, alt: "Gallery image 2" },
    { id: 3, image: gallery3, alt: "Gallery image 3" },
    { id: 4, image: gallery4, alt: "Gallery image 4" },
    { id: 5, image: gallery5, alt: "Gallery image 5" },
    { id: 6, image: gallery6, alt: "Gallery image 6" },
    { id: 7, image: gallery7, alt: "Gallery image 7" },
  ];

  useEffect(() => {
    let current = 0;
    const duration = 1100;
    const step = 25;
    const increment = Math.max(
      1,
      Math.round(yearsExperience / (duration / step)),
    );
    const timer = setInterval(() => {
      current += increment;
      if (current >= yearsExperience) {
        setExperienceCount(yearsExperience);
        clearInterval(timer);
      } else {
        setExperienceCount(current);
      }
    }, step);

    return () => clearInterval(timer);
  }, [yearsExperience]);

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
    <div className="bg-[#050405] text-white">
      <section
        className="relative overflow-hidden bg-cover bg-center text-[#f5f4e6]"
        style={{
          backgroundImage: `linear-gradient(rgba(5,5,7,0.88), rgba(5,5,7,0.82)), url(${heroArea})`,
        }}>
        <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-10">
          <h1 className="text-5xl text-center font-black tracking-tight text-[#f5f4e6] sm:text-6xl lg:text-9xl">
            ABOUT US
          </h1>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-10 section-spacing">
        <section className="scroll-reveal grid gap-10 rounded-[1.5rem] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_40%),rgba(10,10,10,0.95)] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:p-12 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-yellow-300/30 bg-yellow-400/10 px-4 py-2 text-[12px] md:text-sm uppercase tracking-[0.35em] text-yellow-300">
              Premium dining, every day
            </p>
            <h2 className="text-4xl font-black tracking-tight text-[#f5f4e6] sm:text-5xl">
              Delivering memorable dining experiences.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-gray-300">
              From carefully curated flavors to a polished ambience, we craft
              every moment around food that feels indulgent and unmistakably
              crafted.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[10px] bg-[#211f1f] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
                <p className="text-sm uppercase tracking-[0.35em] text-yellow-300">
                  Quality first
                </p>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  We source premium fresh ingredients and cook with care to keep
                  every bite rich and balanced.
                </p>
              </div>
              <div className="rounded-[10px] bg-[#211f1f] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
                <p className="text-sm uppercase tracking-[0.35em] text-white">
                  Authentic flavor
                </p>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  Our menu blends timeless favorites and bold contemporary
                  creations for a taste that lingers.
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-1xl border border-white/10 bg-black/50 shadow-[0_40px_120px_rgba(0,0,0,0.3)]">
            <img
              src={aboutImage}
              alt="Authentic dining"
              className="h-[500px] w-[700px] object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_55%)]"></div>
          </div>
        </section>

        <section className="scroll-reveal mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2.5rem]  p-8 text-center shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl transition duration-500 hover:-translate-y-2">
            <p className="text-5xl font-black text-yellow-400">
              {experienceCount}+
            </p>
            <p className="mt-3 text-sm uppercase tracking-[0.35em] text-gray-300">
              Years of flavor
            </p>
            <p className="mt-4 text-sm leading-7 text-gray-300">
              Since 2013, we have been crafting bold burgers and nostalgic
              bites.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-[#e63740] p-8 text-center shadow-[0_30px_90px_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-500 hover:-translate-y-2">
            <p className="text-5xl font-black text-[#f5f4e6]">2013</p>
            <p className="mt-3 text-sm uppercase tracking-[0.35em] text-gray-300">
              Since launch
            </p>
            <p className="mt-4 text-sm leading-7 text-gray-300">
              A legacy rooted in real ingredients and garage-style hospitality.
            </p>
          </div>
          <div className="rounded-[1.5rem] p-8 text-center  backdrop-blur-xl transition duration-500 hover:-translate-y-2">
            <p className="text-5xl font-black text-[#f5f4e6]">500+</p>
            <p className="mt-3 text-sm uppercase tracking-[0.35em] text-gray-300">
              Happy Customers
            </p>
            <p className="mt-4 text-sm leading-7 text-gray-300">
              Hundreds of guests leave satisfied every week with fresh, juicy
              meals.
            </p>
          </div>
        </section>

        <section className="scroll-reveal grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[2.5rem] border border-white/10 bg-[#e63740] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.4)] transition duration-500 hover:-translate-y-1">
            <span className="inline-flex rounded-full bg-yellow-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-yellow-300">
              Opening Hours
            </span>
            <h3 className="mt-6 text-4xl font-extrabold text-[#f5f4e6]">
              We are open today.
            </h3>
            <p className="mt-6 text-gray-300 leading-8">
              Come by for bold burgers, handcrafted sides, and a warm dining
              atmosphere. We are ready to serve you with premium flavors every
              day except Monday.
            </p>
            <div className="mt-8 space-y-4 text-gray-300">
              <div className="flex items-center justify-between rounded-3xl bg-white/5 p-4">
                <span className="font-semibold text-white">
                  Tuesday - Sunday
                </span>
                <span className="text-sm text-gray-300">
                  10:00 AM – 10:00 PM
                </span>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-white/5 p-4">
                <span className="font-semibold text-white">Monday</span>
                <span className="text-sm text-black">Closed</span>
              </div>
              <p className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-gray-300">
                Plan your visit on our open days for the best experience. We
                close on Monday for rest, prep, and kitchen refresh.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[2.5rem] border border-white/10 bg-[#100c11] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
              <div className="inline-flex rounded-full border border-yellow-300/25 bg-yellow-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-yellow-300">
                Featured experience
              </div>
              <h4 className="mt-6 text-3xl font-bold text-[#f5f4e6]">
                Taste the savings with our daily specials
              </h4>
              <p className="mt-4 text-gray-300 leading-7">
                Premium stacks, loaded sides, and crafted cocktails in a rich
                dark palette designed to make every visit feel special.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200">
                  Daily burger deals
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200">
                  Shareable platters
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200">
                  Crafted sides
                </span>
              </div>
              <button className="mt-8 rounded-full bg-yellow-400 px-8 py-3 text-sm font-semibold text-black transition hover:bg-yellow-300">
                Explore specials
              </button>
            </div>
            {/* <div className="rounded-[2.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.35em] text-yellow-300">
                Authentic tastes
              </p>
              <h4 className="mt-6 text-3xl font-bold text-[#f5f4e6]">
                A trusted kitchen with soulful flavors.
              </h4>
              <p className="mt-4 text-gray-300 leading-7">
                Every menu item is built to feel rich and layered. Our chefs
                honor classic favorites while pushing every dish to be more
                memorable.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[10px] bg-[#211f1f] p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-white">
                    Fresh menu
                  </p>
                  <p className="mt-3 text-base text-gray-200">
                    Daily kitchen creations and seasonal favorites.
                  </p>
                </div>
                <div className="rounded-[10px] bg-[#211f1f] p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-white">
                    Warm service
                  </p>
                  <p className="mt-3 text-base text-gray-200">
                    A welcoming staff focused on effortless hospitality.
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </section>
      

        <section className="scroll-reveal rounded-[1.5rem] bg-[#0b0a0b] p-10 shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full border border-yellow-300/30 bg-yellow-400/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-yellow-300">
                Premium dining
              </span>
              <h3 className="text-4xl font-extrabold text-[#f5f4e6] sm:text-5xl">
                Crafted for groups, celebrations, and unforgettable nights.
              </h3>
              <p className="max-w-xl text-gray-300 leading-8">
                Book a table for a special occasion or just stop by for a bold
                burger and shareable sides. Our space is built for stories worth
                returning to.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-[#090709] p-5 text-center">
                  <p className="text-3xl font-bold text-[#f5f4e6]">8k+</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gray-400">
                    Happy Guests
                  </p>
                </div>
                <div className="rounded-3xl bg-[#090709] p-5 text-center">
                  <p className="text-3xl font-bold text-[#f5f4e6]">
                    {experienceCount}+
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gray-400">
                    Years of flavor
                  </p>
                </div>
                <div className="rounded-1xl bg-[#090709] p-5 text-center">
                  <p className="text-3xl font-bold text-[#f5f4e6]">100%</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gray-400">
                    Satisfaction focus
                  </p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-1xl border border-white/10 bg-black/40 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
              <img
                src={heroArea}
                alt="Dining experience"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <motion.div
          className="mx-auto max-w-7xl px-4 md:-mt-20 sm:px-6 lg:px-8"
          initial={animationsEnabled ? { opacity: 0 } : false}
          whileInView={animationsEnabled ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}>
          {/* SECTION HEADER */}
          <div className="mb-16 text-center">
            <p className="text-red-500 font-bold uppercase tracking-[0.2em] text-sm mb-2">
              Our Moments
            </p>
            <h2 className="text-5xl font-black text-[#f5f4e6] mb-4">Gallery</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-4">
              Check out moments from Nutty's Junkyard Grill - where great food
              and good times come together!
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 mx-auto rounded-full"></div>
          </div>

          {/* GALLERY GRID */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={animationsEnabled ? "hidden" : {}}
            whileInView={animationsEnabled ? "visible" : {}}
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.12,
                  delayChildren: 0.2,
                },
              },
            }}>
            {galleryImages.map((item, index) => (
              <motion.div
                key={item.id}
                className="group relative overflow-hidden rounded-xl shadow-lg shadow-black/20 hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 cursor-pointer h-72"
                variants={
                  animationsEnabled
                    ? {
                        hidden: { opacity: 0, y: 60, scale: 0.85 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { duration: 0.6, ease: "easeOut" },
                        },
                      }
                    : {}
                }
                whileHover={animationsEnabled ? { y: -12, scale: 1.03 } : {}}
                transition={{ duration: 0.5 }}
                onClick={() => setSelectedImage(item)}>
                {/* IMAGE */}
                <motion.img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                  whileHover={
                    animationsEnabled ? { scale: 1.15, rotate: 1 } : {}
                  }
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center">
                  <motion.div
                    className="text-white text-center"
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}>
                    <p className="text-lg font-bold">View Photo</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </main>

      {/* LIGHTBOX MODAL */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 overflow-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}>
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="max-w-5xl max-h-[85vh] w-auto h-auto object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 -right-12 text-white text-4xl font-bold hover:text-red-500 transition duration-300 z-10">
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* ORDER ONLINE SECTION */}
      <motion.section
        className="w-full mt-20 mb-12"
        initial={animationsEnabled ? { opacity: 0, y: 50 } : false}
        whileInView={animationsEnabled ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}>
        <div className="flex flex-col md:flex-row items-center justify-between group relative bg-red-600 overflow-hidden transition duration-500 hover:-translate-y-2 w-full md:rounded-none rounded-lg">
          {/* IMAGE SECTION */}
          <div className="relative w-full md:w-1/2 h-48 sm:h-56 md:h-80 overflow-hidden flex items-center justify-center">
            <img
              src={onlineImg}
              alt="Order Online"
              className="h-full w-full object-contain p-4 sm:p-6 md:p-8 transition duration-700 group-hover:scale-110"
            />
          </div>

          {/* CONTENT SECTION */}
          <div className="w-full md:w-1/2 pt-6 pb-6 sm:pt-8 sm:pb-8 px-6 sm:px-8 md:px-12 lg:px-16 text-center md:text-left flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f4e6] tracking-wide mb-3 sm:mb-4">
              Order Online
            </h3>
            <p className="text-gray-100 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8">
              Fresh burgers and shakes delivered to your door. Order now!
            </p>

            {/* DELIVERY BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <a
  href="https://www.ubereats.com/store/nuttys-junkyard-grill/Uac-GuE-V7yGKUL9PKYi3Q?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMk51dHR5cyUyMGp1bmt5YXJkJTIwR3JpbGwlMjIlMkMlMjJyZWZlcmVuY2UlMjIlM0ElMjJDaElKLS1FdWZ1cFBoVlFSclNBS21ZVU9vNWMlMjIlMkMlMjJyZWZlcmVuY2VUeXBlJTIyJTNBJTIyZ29vZ2xlX3BsYWNlcyUyMiUyQyUyMmxhdGl0dWRlJTIyJTNBNDguMTgxMDk5JTJDJTIybG9uZ2l0dWRlJTIyJTNBLTEyMi4xMzk5MjM3OTk5OTk5OSU3RA%3D%3D&ps=1"
                  target="_blank"
                  rel="noopener noreferrer"                className="hover:opacity-80 transition duration-300 transform hover:scale-110 p-2 bg-white rounded-lg">
                <img
                  src={ubereatsImg}
                  alt="Order on UberEats"
                  className="h-10 sm:h-12 md:h-14 object-contain"
                />
              </a>
              {/* <a
                href="#"
                className="text-white border-2 border-white px-5 sm:px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold text-xs sm:text-sm md:text-base hover:bg-white hover:text-red-600 transition duration-300">
                DoorDash
              </a> */}
              {/* <a
                href="#"
                className="text-white border-2 border-white px-5 sm:px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold text-xs sm:text-sm md:text-base hover:bg-white hover:text-red-600 transition duration-300">
                Grubhub
              </a> */}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutUs;
