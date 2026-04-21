import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Preloader from "./component/Preloader";
import ScrollToTop from "./component/ScrollToTop";
import PageTransition from "./component/PageTransition";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import AboutUs from "./pages/AboutUs";
import { Route, Routes, useLocation } from "react-router-dom";
import Menu from "./pages/Menu";
import Career from "./pages/Career";

const App = () => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    // Show preloader only on initial load
    if (!hasLoaded) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        setHasLoaded(true);
        // Enable animations after preloader completes
        setTimeout(() => setAnimationsEnabled(true), 100);
      }, 1800);

      return () => clearTimeout(timer);
    } else {
      // For subsequent page changes, enable animations immediately
      setAnimationsEnabled(true);
    }
  }, [location.pathname, hasLoaded]);

  return (
    <div>
      <Preloader isLoading={isLoading} />
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home animationsEnabled={animationsEnabled} />
              </PageTransition>
            }
          />
          <Route
            path="/menu"
            element={
              <PageTransition>
                <Menu animationsEnabled={animationsEnabled} />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <AboutUs animationsEnabled={animationsEnabled} />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact animationsEnabled={animationsEnabled} />
              </PageTransition>
            }
          />
          <Route
            path="/career"
            element={
              <PageTransition>
                <Career animationsEnabled={animationsEnabled} />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export default App;
