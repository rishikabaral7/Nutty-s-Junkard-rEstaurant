import React, { useEffect, useRef, useState } from "react";
import HeroPage from "../component/HeroPage";
import about from "../assets/about.webp";
import drink from "../assets/noBg/drink.png";
import fries from "../assets/noBg/Fries.png";
import smokeOutRemove from "../assets/noBg/Smoke-Out.png";
import bbqChickenRemove from "../assets/noBg/BBQ_Chicken.png";
import dualQuadRemove from "../assets/noBg/Dual_Quad.png";
import greenTorinoRemove from "../assets/noBg/Green_Torino.png";
import bigBlockImg from "../assets/noBg/Big_Block.png";
import shelbyBleuImg from "../assets/noBg/Shelby_Bleu.png";
import twoBarrelImg from "../assets/noBg/Twobarrel.png";
import onionRing from "../assets/noBg/Nutty_s_Onion_Rings.png";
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
import BurgerImg from "../assets/image.avif";
import location from "../assets/location.jpg";
import ubereatsImg from "../assets/noBg/ubereats.png";
import { NavLink } from "react-router-dom";

const showcaseItems = [
  {
    name: "Green Torino",
    description: "Chargrilled pepper, cilantro mayo, bacon, and fresh greens.",
    image: greenTorinoRemove,
  },
  {
    name: "Smoke Out",
    description:
      "A bold BBQ burger with pepper jack, pickles, and house sauce.",
    image: smokeOutRemove,
  },
  {
    name: "BBQ Chicken",
    description: "Grilled chicken, smoky BBQ glaze, and melty cheese.",
    image: bbqChickenRemove,
  },
  {
    name: "Dual Quad",
    description: "A loaded classic with double cheese and a crispy finish.",
    image: dualQuadRemove,
  },
  {
    name: "Onion Rings",
    description: "Chargrilled pepper, cilantro mayo, bacon, and fresh greens.",
    image: onionRing,
  },
  {
    name: "Fries",
    description: "Chargrilled pepper, cilantro mayo, bacon, and fresh greens.",
    image: fries,
  },
];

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

const yearsExperience = new Date().getFullYear() - 2013;

const Home = ({ animationsEnabled }) => {
  const getAnimationClass = (baseClass, animationClass) => {
    return animationsEnabled ? `${baseClass} ${animationClass}` : baseClass;
  };
  const [experienceCount, setExperienceCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    if (animationsEnabled) {
      setIsCounting(true);
      let current = 0;
      const duration = 2000; // Increased duration for more dramatic effect
      const step = 50; // Faster updates for smoother animation
      const increment = Math.max(
        1,
        Math.round(yearsExperience / (duration / step)),
      );
      const counter = setInterval(() => {
        current += increment;
        if (current >= yearsExperience) {
          setExperienceCount(yearsExperience);
          setIsCounting(false);
          clearInterval(counter);
        } else {
          setExperienceCount(current);
        }
      }, step);

      return () => clearInterval(counter);
    }
  }, [animationsEnabled, yearsExperience]);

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

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.65 },
    );

    revealTargets.forEach((target) => observer.observe(target));
    cardRefs.current.forEach((card) => {
      if (card) cardObserver.observe(card);
    });

    return () => {
      observer.disconnect();
      cardObserver.disconnect();
    };
  }, []);

  return (
    <div className=" text-white">
      <style>{`
        @keyframes countGlow {
          0%, 100% {
            text-shadow: 0 0 20px rgba(250, 204, 21, 0.4);
            transform: scale(1);
          }
          50% {
            text-shadow: 0 0 40px rgba(250, 204, 21, 0.8), 0 0 60px rgba(250, 204, 21, 0.6);
            transform: scale(1.1);
          }
        }
        @keyframes countPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .counting-effect {
          animation: countGlow 0.8s ease-in-out infinite, countPulse 0.3s ease-in-out infinite;
        }
      `}</style>
      <HeroPage animationsEnabled={animationsEnabled} />

      <main className="w-full pb-12 md:pb-24">
        <section className="scroll-reveal grid bg-black gap-8 md:gap-10 px-4 sm:px-6 md:px-8 lg:px-20 py-8 md:py-12 lg:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div
            className={`rounded-[2.5rem] p-6 sm:p-8 md:p-10 ${animationsEnabled ? "motion-safe:animate-slideup" : ""}`}>
            <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-yellow-600">
              About Us
            </span>
            <h3 className="mt-4 sm:mt-6 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#f5f4e6]">
              Welcome to Nutty's Junkyard
            </h3>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-300 leading-6 sm:leading-8">
              Since opening in 2013, Nutty's Junkyard Grill has been serving up
              handmade burgers and milkshakes in our vintage
              junkyard-garage-themed spot. We proudly source fresh ingredients
              from local farms, supporting our community with every bite. Good
              food, local love, and a touch of nostalgia — that's what we are
              all about.
            </p>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-gray-300 leading-6 sm:leading-8">
              Every meal is designed with bold flavors, premium ingredients, and
              a warm atmosphere built for friends and family.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[2rem] p-5 text-center backdrop-blur-xl transition duration-700 hover:-translate-y-2">
                <p
                  className={`text-5xl sm:text-6xl font-extrabold text-yellow-400 transition-all duration-300 ${
                    isCounting
                  }`}>
                  {experienceCount}+
                </p>
                <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-gray-300">
                  Years Experience
                </p>
              </div>
            </div>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <NavLink
                to="/menu"
                className={`rounded-full bg-yellow-400 px-6 sm:px-8 py-3 text-sm font-semibold text-black transition duration-300 hover:bg-yellow-300 ${animationsEnabled ? "motion-safe:animate-float" : ""}`}>
                View Menu
              </NavLink>
              <NavLink
                to="/about"
                className={`rounded-full border border-gray-300 bg-[#f5f4e6] px-6 sm:px-8 py-3 text-sm font-semibold text-red-500 transition duration-300 hover:bg-gray-50 ${animationsEnabled ? "motion-safe:animate-float" : ""}`}>
                Learn More
              </NavLink>
            </div>
          </div>

          <div className="overflow-hidden rounded bg-black/50 shadow-[0_20px_60px_rgba(0,0,0,0.15)] md:shadow-[0_40px_120px_rgba(0,0,0,0.3)]">
            <img
              src={about}
              alt="About us"
              className="h-64 sm:h-80 md:h-[600px] w-full object-cover"
            />
          </div>
        </section>
        <section className="w-full overflow-hidden py-12 md:py-16 bg-red-500/80">
          <div className="w-full px-4 sm:px-6">
            <h2 className="text-center text-2xl sm:text-3xl font-bold tracking-widest text-[#f5f4e6] mb-8 md:mb-10">
              POPULAR ITEMS
            </h2>

            <div className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto px-4 scrollbar-hide scroll-smooth snap-x snap-mandatory pb-4 scroll-px-4">
              {[...showcaseItems, ...showcaseItems].map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  ref={(el) => (cardRefs.current[index] = el)}
                  data-index={index}
                  className={`min-w-[260px] sm:min-w-[280px] md:min-w-[300px] snap-center shrink-0 p-3 sm:p-4 md:p-6 text-center transition duration-300 hover:-translate-y-1 flex flex-col items-center overflow-hidden ${
                    activeIndex === index ? "scale-105 md:min-w-[340px]" : ""
                  }`}>
                  {/* Image */}
                  <div className="flex h-36 sm:h-44 md:h-52 items-center justify-center mb-3 sm:mb-4 w-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain max-w-[200px] sm:max-w-[600px]"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base md:text-lg font-extrabold text-[#f5f4e6] uppercase leading-tight break-words w-full px-1">
                    {item.name}
                  </h3>

                  {/* Description */}
                  {/* <p className="text-xs sm:text-sm text-[#f2ebe2]/80 mt-2 leading-relaxed w-full px-1 break-words overflow-hidden sm:line-clamp-3">
  {item.description}
</p> */}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-reveal grid gap-6 md:gap-8 px-4 sm:px-6 md:px-8 lg:px-20 py-12 md:py-20 bg-[#100c11] lg:grid-cols-[1fr_1fr]">
          <div
            className={`relative overflow-hidden p-6 sm:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.45)] transition duration-500 ease-out hover:-translate-y-1 ${animationsEnabled ? "motion-safe:animate-slideup" : ""}`}>
            <div className="pointer-events-none absolute"></div>
            <div className="pointer-events-none absolute right-4 sm:right-6 top-8 sm:top-12 h-16 sm:h-20 w-16 sm:w-20 rounded-full bg-pink-500/10 blur-3xl"></div>
            <div className="pointer-events-none absolute left-4 sm:left-6 bottom-12 sm:bottom-16 h-12 sm:h-16 w-12 sm:w-16 rounded-full bg-yellow-400/10 blur-3xl"></div>
            <span className="inline-flex items-center gap-2 rounded-full bg-red-500/90 border border-white/20 px-3 sm:px-4 py-2 text-xs uppercase tracking-[0.35em] text-[#f5f4e6]">
              <span className="h-2 w-2 rounded-full bg-yellow-300"></span>
              Sip Something Amazing
            </span>
            <h3 className="mt-6 sm:mt-8 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#f5f4e6]">
              Signature Drinks You’ll Love
            </h3>
            <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base text-gray-300 leading-6 sm:leading-8 break-words">
              Made fresh. Blended thick. Packed with flavor. Your perfect sip
              starts here.
            </p>

            <div className="mt-2 md:h-[700px] sm:mt-10 overflow-hidden rounded-[2rem]  p-4 sm:p-6">
              <div className="relative h-[300px] sm:h-[700px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br  bg-red-500 to-white/10 ">
                <div className="absolute -right-8 sm:-right-10 bottom-6 sm:bottom-8 sm:h-28 w-50 sm:w-28 rounded-full bg-pink-300/20 blur-3xl"></div>
                <img
                  src={drink}
                  alt="drink"
                  className="absolute inset-0 h-full w-full object-contain pt-10 "
                />
              </div>
            </div>
          </div>

          <div
            className={`group relative overflow-hidden  border border-white/10 bg-[#080708] shadow-[0_40px_120px_rgba(0,0,0,0.45)] transition duration-500 ease-out hover:-translate-y-1 ${animationsEnabled ? "motion-safe:animate-slideup" : ""}`}>
            <div className=" absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_40%)] opacity-0 transition duration-500 group-hover:opacity-100"></div>
            <img
              src={BurgerImg}
              alt="The Over-Worked Burger"
              className="h-[400px] md:h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[10px] md:text-xs uppercase tracking-[0.35em] text-white shadow-lg backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-red-500"></span>
              Popular
            </div>
            {/* <div className="absolute right-4 sm:right-6 bottom-4 sm:bottom-6 hidden rounded-full border border-white/10 bg-yellow-400/10 px-3 sm:px-4 py-2 text-xs uppercase tracking-[0.35em] text-yellow-200 shadow-lg sm:block">
              New arrival
            </div> */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10">
              <span className="inline-flex rounded-full bg-yellow-400/10 px-3 sm:px-4 py-2 text-[12px] md:text-xs uppercase tracking-[0.35em] text-yellow-300">
                The Four Patty Meal
              </span>
              <h3 className="mt-3 sm:mt-4 text-[20px] md:text-2xl sm:text-3xl md:text-4xl font-extrabold text-yellow-300">
                The Over Worked Burger
              </h3>
              <p className="mt-3 sm:mt-5 max-w-md text-[14px] md:text-sm sm:text-base text-yellow-100 leading-6 sm:leading-8 break-words">
                Four juicy patties, melted cheese, pickles, and savory sauce
                stacked high for the biggest hunger crusher on the menu.
              </p>
              {/* <button className="mt-6 sm:mt-8 rounded-full bg-[#f5f4e6] px-6 sm:px-8 py-3 text-sm font-semibold text-black transition duration-300 hover:bg-white/90">
                Order the stack
              </button> */}
            </div>
          </div>
        </section>

        <section className="scroll-reveal rounded-[2.5rem] border border-white/10 bg-[#0b090c] p-6 sm:p-8 md:p-10 lg:p-14  mx-4 sm:mx-6 md:mx-8 lg:mx-0 lg:px-30">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-yellow-300">
                Contact Us
              </span>
              <h3 className="mt-3 sm:mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#f5f4e6]">
                Reach out for information
              </h3>
              <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base text-gray-300 leading-6 sm:leading-7 break-words">
                Contact Nutty's Junkyard Grill for menu details, location info,
                or general questions. We're happy to provide information and
                help you learn more about our restaurant.
              </p>
              <div className="mt-6 sm:mt-8 grid gap-3 sm:gap-4 sm:grid-cols-2">
                <div className="rounded-[1.75rem] border border-white/10 bg-[#e63740] p-4 sm:p-6">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-yellow-300">
                    Hours
                  </p>
                  <p className="mt-2 sm:mt-3 text-base sm:text-lg font-semibold text-[#f5f4e6]">
                    Daily 11am - 11pm
                  </p>
                  <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-300">
                    Open late for dinner and weekend guests.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] h-80 md:h-90 border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-xl">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-yellow-300">
                Get in touch
              </p>
              <p className="mt-2 sm:mt-3 text-base sm:text-lg font-semibold text-[#f5f4e6]">
                Information only, no reservations here
              </p>
              <p className="mt-2 sm:mt-3 text-sm text-gray-300">
                Send us a message or call for questions about the menu, the
                location, or our services.
              </p>
              <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3 text-left text-gray-100">
                <div>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-yellow-300">
                    Phone
                  </p>
                  <p className="text-sm sm:text-lg font-semibold">
                    (615) 555-0123
                  </p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-yellow-300">
                    Email
                  </p>
                  <p className="text-sm mb-8 md:mb-3 sm:text-lg font-semibold">
                    hello@nuttysjunkyard.com
                  </p>
                </div>
              </div>
              <NavLink
                to="/contact"
                className="mt-6 md:mt-2 w-full rounded-full bg-yellow-400 px-6 sm:px-8 py-3 text-sm font-semibold text-black transition text-center hover:bg-yellow-300 block">
                Contact Us
              </NavLink>
            </div>
          </div>
        </section>
        <section className="w-full  mt-20 sm:px-6 mb-70 md:mb-8 px-4 md:px-8 lg:px-30 h-[225px]">
          {/* CARD */}
          <div
            className={`flex flex-col md:flex-row justify-between group relative rounded-[8px] md:rounded-[2.5rem] bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden transition duration-500 ${animationsEnabled ? "motion-safe:animate-slideup" : ""} hover:-translate-y-2 hover:shadow-[0_30px_100px_rgba(0,0,0,0.4)]`}>
            <div className="relative h-70 overflow-hidden ">
              <img
                src={location}
                alt="Discover locations"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            <div className="pt-16 pb-10 px-8 text-left md:text-center">
              <h3 className="text-2xl md:text-3xl lg:text-4xl text-left font-bold text-[#f5f4e6] tracking-wide">
                Order Online
              </h3>
              <p className="mt-3 md:text-left text-gray-400 text-sm leading-relaxed break-words">
                Enjoy our signature burgers and shakes at home. Available on
                Uber Eats and delivery platforms.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-start md:justify-start items-center">
                <a
                  href="https://www.ubereats.com/store/nuttys-junkyard-grill/Uac-GuE-V7yGKUL9PKYi3Q?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMk51dHR5cyUyMGp1bmt5YXJkJTIwR3JpbGwlMjIlMkMlMjJyZWZlcmVuY2UlMjIlM0ElMjJDaElKLS1FdWZ1cFBoVlFSclNBS21ZVU9vNWMlMjIlMkMlMjJyZWZlcmVuY2VUeXBlJTIyJTNBJTIyZ29vZ2xlX3BsYWNlcyUyMiUyQyUyMmxhdGl0dWRlJTIyJTNBNDguMTgxMDk5JTJDJTIybG9uZ2l0dWRlJTIyJTNBLTEyMi4xMzk5MjM3OTk5OTk5OSU3RA%3D%3D&ps=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" hover:opacity-80 transition duration-300 transform hover:scale-105">
                  <img
                    src={ubereatsImg}
                    alt="Order on UberEats"
                    className="bg-white h-12 sm:h-14 object-contain"
                  />
                </a>
                {/* <a
                  href="#"
                  className="text-orange-400 border border-orange-400 px-5 py-2 rounded-full font-semibold text-sm hover:bg-orange-400 hover:text-black transition duration-300">
                  DoorDash
                </a>
                <a
                  href="#"
                  className="text-yellow-400 border border-yellow-400 px-5 py-2 rounded-full font-semibold text-sm hover:bg-yellow-400 hover:text-black transition duration-300">
                  Grubhub
                </a> */}
              </div>
            </div>
          </div>

          {/* CARD 2 */}
        </section>
      </main>
    </div>
  );
};

export default Home;
