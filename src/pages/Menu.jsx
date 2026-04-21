import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import bigBlockImg from "../assets/noBg/Big_Block.png";
import shelbyBleuImg from "../assets/noBg/Shelby_Bleu.png";
import twoBarrelImg from "../assets/noBg/Twobarrel.png";
import smokeOutImg from "../assets/noBg/Smoke-Out.png";
import shortBlockImg from "../assets/noBg/Short_Block.png";
import fourBangerImg from "../assets/noBg/4-Banger.png";
import greenTorinoImg from "../assets/noBg/Green_Torino.png";
import triPowerImg from "../assets/noBg/Tri-Power.png";
import trunkJunkImg from "../assets/noBg/Trunk_Junk.png";
import dualQuadImg from "../assets/noBg/Dual_Quad.png";
import chickenBurgerImg from "../assets/noBg/Chicken_Burger.png";
import bbqChickenImg from "../assets/noBg/BBQ_Chicken.png";
import chickenClubImg from "../assets/noBg/Chicken_Club.png";
import thunderbirdImg from "../assets/noBg/Thunderbird.png";
import hubCapImg from "../assets/noBg/Hub_Cap_Grilled_Cheese.png";
import friesImg from "../assets/noBg/Fries.png";
import heroPage from "../assets/menu bg.jpg";
import gallery1 from "../assets/gallery/1.jpg";
import gallery2 from "../assets/gallery/2.jpg";
import gallery3 from "../assets/gallery/3.jpg";
import gallery4 from "../assets/gallery/4.jpg";
import gallery5 from "../assets/gallery/5.jpg";
import gallery6 from "../assets/gallery/6.jpg";
import gallery7 from "../assets/gallery/7.jpg";
import onlineImg from "../assets/noBg/online.png";
import ubereatsImg from "../assets/noBg/ubereats.png";

const menuSections = [
  {
    title: "1/3 Pound Burgers",
    subtitle: "Signature burgers",
    items: [
      {
        name: "Big Block",
        description:
          "Lettuce, tomato, onion, pickle, American cheese, our sauce, bacon on a sesame seed bun.",
        price: "$10.49",
        image: bigBlockImg,
      },
      {
        name: "Shelby Bleu",
        description:
          "Lettuce, tomato, our sauce, bacon, melted bleu cheese on a pub bun.",
        price: "$8.99",
        image: shelbyBleuImg,
      },
      {
        name: "Two-Barrel",
        description:
          "Lettuce, tomato, onion, pickle, American cheese, our sauce on a sesame seed bun. Same as Big Block but without bacon.",
        price: "$8.99",
        image: twoBarrelImg,
      },
      {
        name: "Smoke-Out",
        description:
          "Lettuce, tomato, homemade BBQ sauce, pepperjack cheese on a pub bun. Great with mayonnaise and red onion.",
        price: "$7.99",
        image: smokeOutImg,
      },
      {
        name: "Short Block",
        description:
          "Lettuce, American cheese, our sauce on a sesame seed bun.",
        price: "$6.99",
        image: shortBlockImg,
      },
      {
        name: "4-Banger",
        description:
          "A simple burger with just lettuce and sauce on a sesame seed bun.",
        price: "$10.99",
        image: fourBangerImg,
      },
      {
        name: "Green Torino",
        description:
          "Chargrilled Anaheim pepper, lettuce, tomato, cilantro mayo, bacon on a pub bun.",
        price: "$12.49",
        image: greenTorinoImg,
      },
    ],
  },
  {
    title: "1/2 Pound Burgers",
    subtitle: "Premium burgers",
    items: [
      {
        name: "Dual-Quad",
        description:
          "Lettuce, tomato, onion, pickle, 2 slices American cheese, bacon on a sesame seed bun.",
        price: "$11.49",
        image: dualQuadImg,
      },
      {
        name: "Tri-Power",
        description:
          "Lettuce, tomato, onion, pickle, 2 slices American cheese on a sesame seed bun. No bacon!",
        price: "$14.49",
        image: triPowerImg,
      },
      {
        name: "Trunk Junk",
        description:
          "Lettuce, tomato, sautéed mushrooms and onions under two slices American cheese, our sauce, and bacon on a sesame seed bun.",
        price: "$11.49",
        image: trunkJunkImg,
      },
    ],
  },
  {
    title: "Chicken Burgers",
    subtitle: "Chargrilled favorites",
    items: [
      {
        name: "Chicken Burger",
        description:
          "Lettuce, tomato, basil mayo, chargrilled chicken breast on a pub bun.",
        price: "$9.99",
        image: chickenBurgerImg,
      },
      {
        name: "BBQ Chicken Burger",
        description:
          "Same as chicken burger, with homemade BBQ sauce instead of basil mayo.",
        price: "$11.99",
        image: bbqChickenImg,
      },
      {
        name: "Chicken Club",
        description:
          "Chargrilled chicken breast, lettuce, tomato, basil mayo, Swiss cheese, bacon on a pub bun.",
        price: "$11.99",
        image: chickenClubImg,
      },
      {
        name: "Thunderbird",
        description:
          "BBQ sauce, cheddar cheese, basil mayo, lettuce, tomato on a pub bun.",
        price: "$9.99",
        image: thunderbirdImg,
      },
    ],
  },
  {
    title: "Meat Alternatives",
    subtitle: "Plant powered",
    items: [
      {
        name: "The Cruiser",
        description:
          "Black bean patty, sautéed onions and bell peppers, basil mayo on a pub bun.",
        price: "$8.99",
        image: hubCapImg,
      },
      {
        name: "Hub Cap Grilled Cheese",
        description:
          "Three slices of American cheese melted on toasted sourdough bread.",
        price: "$4.99",
        image: hubCapImg,
      },
    ],
  },
  {
    title: "From The Sea",
    subtitle: "Ocean fresh",
    items: [
      {
        name: "Wild Caught Alaskan Cod Fish And Chips",
        description: "Served with fries, lemon, and tartar.",
        price: "$10.99 / $15.99",
        image: friesImg,
      },
    ],
  },
  {
    title: "Drinks",
    subtitle: "Liquid refreshment",
    items: [
      {
        name: "Locally Made Glass Bottle Vintage Sodas",
        description:
          "Classic small-batch sodas served cold in vintage glass bottles.",
        price: "$2.99",
      },
      {
        name: "Fountain Sodas",
        description:
          "House-made fountain sodas poured fresh with crisp cola or citrus notes.",
        price: "$6.99",
      },
      {
        name: "Hand-Dipped Milkshakes",
        description:
          "Choose Raspberry or one of our specialty flavors: Real Banana, Chocolate, Caramel, Blueberry, Strawberry, Vanilla, Oreo Cookie, Pineapple, Orange Creamsicle, Mixed Berries.",
        price: "$6.99",
      },
    ],
  },
];

// Gallery Images
const galleryImages = [
  { id: 1, image: gallery1, alt: "Nutty's Junkyard Burgers and Fries" },
  { id: 2, image: gallery2, alt: "Delicious Burgers with Toppings" },
  { id: 3, image: gallery3, alt: "Golden Fried Onion Rings" },
  { id: 4, image: gallery4, alt: "Fresh Fish Sandwich" },
  { id: 5, image: gallery5, alt: "Creamy Milkshake" },
  { id: 6, image: gallery6, alt: "Classic Burger with Beer" },
  { id: 7, image: gallery7, alt: "Restaurant Onion Rings" },
];

const Menu = ({ animationsEnabled }) => {
  const [activeTab, setActiveTab] = useState("burgers");
  const [selectedImage, setSelectedImage] = useState(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0.5]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);
  const activeSections =
    activeTab === "drinks"
      ? [menuSections.find((s) => s.title === "Drinks")]
      : menuSections.filter((section) => section.title !== "Drinks");

  return (
    <div className="min-h-screen bg-[#050405] text-white">
      {/* HERO SECTION */}
      <motion.div
        className="relative h-[300px] md:h-[60vh] w-full overflow-hidden"
        initial={animationsEnabled ? { opacity: 0, y: 50 } : false}
        animate={animationsEnabled ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          opacity: animationsEnabled ? opacity : 1,
          scale: animationsEnabled ? scale : 1,
        }}>
        <motion.img
          src={heroPage}
          alt="Menu Hero"
          className="w-full h-full object-cover"
          style={{ y }}
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="text-center text-white max-w-4xl px-4"
            initial={animationsEnabled ? { opacity: 0, y: 30 } : false}
            animate={animationsEnabled ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <h1 className="text-4xl md:text-5xl md:text-8xl font-bold mb-4 text-[#f5f4e6]">
              Our Menu
            </h1>
            <p
              className="text-sm md:text-xl font-light leading-relaxed"
              style={{ fontFamily: "Poppins, sans-serif" }}>
              Discover our mouthwatering collection of handcrafted burgers,
              premium sides, and refreshing beverages.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* MENU SECTION */}
      <motion.div
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
        initial={animationsEnabled ? { opacity: 0 } : false}
        whileInView={animationsEnabled ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        viewport={{ once: true }}>
        {/* TAB BUTTONS */}
        <motion.div
          className="mb-16 flex flex-wrap items-center justify-center gap-4"
          initial={animationsEnabled ? { opacity: 0, scale: 0.8 } : false}
          whileInView={animationsEnabled ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}>
          <button
            onClick={() => setActiveTab("burgers")}
            className={`px-8 py-3 rounded-full font-bold transition duration-300 transform hover:scale-105 ${
              activeTab === "burgers"
                ? "bg-red-500 text-white shadow-lg shadow-red-500/50"
                : "bg-[#f5f4e6] text-gray-900 border-2 border-gray-200 hover:border-red-500"
            }`}>
            🍔 Burgers
          </button>
          <button
            onClick={() => setActiveTab("drinks")}
            className={`px-8 py-3 rounded-full font-bold transition duration-300 transform hover:scale-105 ${
              activeTab === "drinks"
                ? "bg-red-500 text-white shadow-lg shadow-red-500/50"
                : "bg-[#f5f4e6] text-gray-900 border-2 border-gray-200 hover:border-red-500"
            }`}>
            🥤 Drinks
          </button>
        </motion.div>

        {/* SECTIONS */}
        <div className="space-y-20">
          {activeSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={animationsEnabled ? { opacity: 0, y: 100 } : false}
              whileInView={animationsEnabled ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: sectionIndex * 0.2 }}
              viewport={{ once: true }}>
              {/* SECTION HEADER */}
              <div className="mb-12 text-center">
                <p className="text-red-500 font-bold uppercase tracking-[0.2em] text-sm mb-2">
                  {section.subtitle}
                </p>
                <h2 className="md:text-5xl text-3xl font-black text-[#f5f4e6] mb-4">
                  {section.title}
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-red-500 mx-auto rounded-full"></div>
              </div>

              {/* GRID LAYOUT */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                initial={animationsEnabled ? "hidden" : {}}
                whileInView={animationsEnabled ? "visible" : {}}
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                      delayChildren: 0.2,
                    },
                  },
                }}>
                {section.items.map((item) => (
                  <motion.div
                    key={item.name}
                    className="group relative overflow-hidden shadow-lg shadow-black/20 hover:shadow-2xl transition duration-300 transform hover:-translate-y-2"
                    variants={
                      animationsEnabled
                        ? {
                            hidden: { opacity: 0, y: 50, scale: 0.9 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: { duration: 0.6, ease: "easeOut" },
                            },
                          }
                        : {}
                    }
                    whileHover={
                      animationsEnabled ? { y: -8, scale: 1.02 } : {}
                    }>
                    {/* IMAGE CONTAINER */}
                    <div className="relative h-50 b overflow-hidden flex items-center justify-center bg-gradient-to-br from-gray-800 to-black">
                      {item.image && (
                        <motion.img
                          src={item.image}
                          alt={item.name}
                          className="w-4/5 h-4/5 object-contain transition duration-500 group-hover:scale-125"
                          whileHover={animationsEnabled ? { rotate: 2 } : {}}
                        />
                      )}
                    </div>

                    {/* CONTENT */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#f5f4e6] mb-2 group-hover:text-yellow-300 transition duration-300">
                        {item.name}
                      </h3>
                      {item.price && (
                        <p className="text-lg font-semibold text-yellow-300 mb-4">
                          {item.price}
                        </p>
                      )}
                      <p className="text-sm text-gray-300 leading-relaxed  h-30 line-clamp-4">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* GALLERY SECTION */}
      <motion.div
        className="mx-auto max-w-7xl px-4  sm:px-6 lg:px-8 md:mb-10"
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
            Check out moments from Nutty's Junkyard Grill - where great food and
            good times come together!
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
                whileHover={animationsEnabled ? { scale: 1.15, rotate: 1 } : {}}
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
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start items-center">
              <a
                  href="https://www.ubereats.com/store/nuttys-junkyard-grill/Uac-GuE-V7yGKUL9PKYi3Q?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMk51dHR5cyUyMGp1bmt5YXJkJTIwR3JpbGwlMjIlMkMlMjJyZWZlcmVuY2UlMjIlM0ElMjJDaElKLS1FdWZ1cFBoVlFSclNBS21ZVU9vNWMlMjIlMkMlMjJyZWZlcmVuY2VUeXBlJTIyJTNBJTIyZ29vZ2xlX3BsYWNlcyUyMiUyQyUyMmxhdGl0dWRlJTIyJTNBNDguMTgxMDk5JTJDJTIybG9uZ2l0dWRlJTIyJTNBLTEyMi4xMzk5MjM3OTk5OTk5OSU3RA%3D%3D&ps=1"
                  target="_blank"
                  rel="noopener noreferrer"
                className="hover:opacity-80 transition duration-300 transform hover:scale-110 p-2 bg-white rounded-lg">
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
              </a>
              <a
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

export default Menu;
