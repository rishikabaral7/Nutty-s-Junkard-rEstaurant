import React from "react";
import bigBlockImg from "../assets/noBg/Big_Block.png";
import shelbyBleuImg from "../assets/noBg/Shelby_Bleu.png";
import twoBarrelImg from "../assets/noBg/TwoBarrel.png";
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
import { NavLink } from "react-router-dom";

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
        name: "Two Barrel",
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

const HeroPage = ({ animationsEnabled }) => {
  const getAnimationClass = (baseClass, animationClass) => {
    return animationsEnabled ? `${baseClass} ${animationClass}` : baseClass;
  };
  const activeSections = menuSections;

  return (
    <div className="relative lg:h-[100vh] pt-20 md:pr-15 w-full overflow-hidden bg-[#8B0000] flex items-center">
      <style>{`
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(250, 204, 21, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(250, 204, 21, 0.8);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-slide-in-left {
          animation: slideInFromLeft 0.8s ease-out 0.4s both;
        }
        .animate-slide-in-right {
          animation: slideInFromRight 0.8s ease-out 0.4s both;
        }
        .animate-zoom-in {
          animation: zoomIn 0.8s ease-out both;
        }
        .animate-fade-up-1 {
          animation: fadeInUp 0.8s ease-out both;
        }
        .animate-fade-up-2 {
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }
        .animate-fade-up-3 {
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }
        .animate-fade-up-4 {
          animation: fadeInUp 0.8s ease-out 0.6s both;
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>

      {/* Animated background circles */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-yellow-400/15 blur-3xl animate-float"></div>
      <div
        className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-red-500/10 blur-3xl animate-float"
        style={{ animationDelay: "1s" }}></div>

      {/* BACK TEXT */}
      <h1 className="absolute text-[80px] md:text-[120px] lg:text-[170px] xl:text-[200px] font-black text-white/10 left-1/2 -translate-x-1/2 top-40 md:top-20 lg:top-16 z-0 animate-fade-up-1">
        Nutty's
      </h1>

      <h1 className="absolute text-[80px] md:text-[120px] lg:text-[170px] xl:text-[180px] font-black text-white/10 left-1/2 -translate-x-1/2  sm:bottom-20 bottom-70 lg:bottom-10 z-0 animate-fade-up-1">
        Junkyard
      </h1>

      <div className="relative z-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center w-full mt-0 mb-10 px-3">
        <div className=" bg-cover bg-center relative">
          <div className="relative text-[#f5f4e6] flex items-center   md:pt-10">
            <div
              className={`max-w-xl mx-10 ${animationsEnabled ? "animate-slideup" : ""}`}>
              <h2
                className="text-3xl  lg:text-4xl"
                style={{
                  fontFamily: "Lobster Two, cursive",
                  transform: "skew(-12deg)",
                }}>
                Super Delicious
              </h2>

              <h1
                className="text-6xl lg:text-9xl text-yellow-400 mt-2 tracking-[0.35em]"
                style={{
                  fontFamily: "Anton, sans-serif",
                  letterSpacing: "9px",
                  textShadow: "4px 4px 1px #000000",
                }}>
                BURGER
              </h1>

              <p className="lg:text-xl sm:text-[14px] text-gray-300 mt-6 max-w-xl leading-9">
                Burgers, fries, and shakes with a junkyard soul. Grilled hot,
                stacked high, and made to satisfy every craving.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <NavLink 
                  className={`inline-flex items-center justify-center rounded-full bg-yellow-400 py-3 px-6 lg:px-8 lg:py-4 sm:text-[12px] lg:text-sm font-semibold text-black transition duration-500 hover:bg-yellow-300 ${animationsEnabled ? "motion-safe:animate-float" : ""}`}>
                  Order Now
                </NavLink>
                <NavLink to='/menu'
                  className={`inline-flex items-center justify-center rounded-full border border-white sm:text-[12px] px-6 py-3 lg:text-sm font-semibold text-white transition duration-500 hover:bg-white hover:text-black hover:border-yellow-300 ${animationsEnabled ? "motion-safe:animate-float" : ""}`}>
                  View Menu
                </NavLink>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center items-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-72 h-72 rounded-full bg-yellow-400/10 blur-3xl animate-pulse animate-float"></div>
          </div>

          <div className="relative flex items-center justify-center">
            <img
              src={activeSections[0]?.items[1]?.image}
              alt="burger-left"
              className={`absolute md:right-[120px] lg:right-[190px] xl:right-[270px] sm:right-[170px] right-[100px] top-1/2 w-[170px] sm:w-[100px] xl:w-[410px] lg:w-[300px] md:w-[240px] -translate-y-1/2 -translate-x-4 z-10 drop-shadow-[0_15px_35px_rgba(0,0,0,0.7)] ${animationsEnabled ? "animate-slide-in-left" : ""}`}
            />

            <img
              src={activeSections[0]?.items[0]?.image}
              alt="burger"
              className={`relative z-20 sm:w-70 w-[220px] md:w-[340px] lg:w-[500px] xl:w-[550px] drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] ${animationsEnabled ? "animate-zoom-in" : ""}`}
            />

            <img
              src={activeSections[0]?.items[2]?.image}
              alt="burger-right"
              className={`absolute md:left-[130px] lg:left-[200px] xl:left-[290px]  left-[110px] sm:left-[180px] top-1/2 w-[170px] sm:w-[220px] lg:w-[300px] xl:w-[410px] md:w-[260px] -translate-y-1/2 translate-x-4 z-10 drop-shadow-[0_15px_35px_rgba(0,0,0,0.7)] ${animationsEnabled ? "animate-slide-in-right" : ""}`}
            />
          </div>

          <div className="absolute w-[500px] h-[500px] bg-yellow-400/10 blur-3xl rounded-full"></div>
        </div>
      </div>

      {/* SIDE TEXT */}
      <div
        className={`hidden md:block md:-right-19 absolute xl:right-5 lg:top-[370px] xl:top-[400px] -translate-y-1/2 rotate-90 text-white/60 tracking-[0.4em] md:text-[10px] lg:text-[12px] xl:text-[16px] ${animationsEnabled ? "animate-fade-up-4" : ""}`}>
        FRESH BUNS • FRESH GREENS • JUICY PATTIES
      </div>
    </div>
  );
};

export default HeroPage;
