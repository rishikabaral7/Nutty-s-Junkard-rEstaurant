import React from "react";

const Preloader = ({ isLoading }) => {
  return (
    <>
      <style>{`
        @keyframes spinRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes pulse-ring {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 204, 21, 0.7),
                        0 0 0 0 rgba(230, 55, 64, 0.7);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 0 20px rgba(255, 204, 21, 0),
                        0 0 0 30px rgba(230, 55, 64, 0);
            transform: scale(1.05);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 204, 21, 0),
                        0 0 0 0 rgba(230, 55, 64, 0);
            transform: scale(1);
          }
        }

        @keyframes fadeInScale {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes fadeOutScale {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.5); }
        }

        @keyframes slideUpFade {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
          @keyframes slideUpExit {
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(-100%);
    opacity: 1;
  }
}

.slide-up-exit {
  animation: slideUpExit 0.9s cubic-bezier(0.76, 0, 0.24, 1) forwards;
}

        /* 🔥 TEXT FILL EFFECT */
        .loader-text {
          position: relative;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.4);

          background: linear-gradient(to top, white 50%, transparent 50%);
          background-size: 100% 200%;
          background-position: 0 100%;

          -webkit-background-clip: text;
          background-clip: text;

          animation: fillText 3s ease-in-out infinite;
        }

        @keyframes fillText {
          0% { background-position: 0 100%; }
          50% { background-position: 0 0%; }
          100% { background-position: 0 100%; }
        }

        .loader-spin {
          animation: spinRotate 3s linear infinite;
        }

        .pulse-ring-animate {
          animation: pulse-ring 2.5s ease-out infinite;
        }

        .fade-in-scale {
          animation: fadeInScale 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .fade-out-scale {
          animation: fadeOutScale 0.6s ease-in forwards;
        }

        .slide-up-fade {
          animation: slideUpFade 0.8s ease-out 0.2s both;
        }
      `}</style>

      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#050405] via-black to-[#1a0a0f] ${
isLoading ? "fade-in-scale" : "slide-up-exit pointer-events-none"        }`}
      >
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full  blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full  blur-3xl animate-pulse"></div>

        {/* Main Content */}
        <div className="relative flex flex-col items-center justify-center">

          {/* Pulse ring */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full pulse-ring-animate border-2 border-transparent"></div>
            </div>

            {/* 🔥 TEXT LOADER (MAIN FEATURE) */}
            <div className="relative w-[320px] h-[120px] flex items-center justify-center fade-in-scale">
              <h1 className="loader-text text-3xl md:text-5xl text-center leading-tight">
                Nutty's Junkyard
              </h1>
            </div>
          </div>

      

            

       
        </div>
      </div>
    </>
  );
};

export default Preloader;