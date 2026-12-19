
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  // useNavigate,
} from "react-router-dom";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
} from "motion/react";

import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import CtrlXIntro from "./pages/xintro";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-white"
      style={{ scaleX: scrollYProgress }}
    />
  );
}


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
          <CtrlXIntro/>

      <motion.div
        key={location.pathname}
        initial={{
          opacity: 0,
          y: 18,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -12,
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </motion.div>

    </AnimatePresence>
  );
}


function App() {
  return (
    <BrowserRouter>

      <MotionConfig reducedMotion="user">

        <ScrollToTop />
        <ScrollReveal />
        <ScrollProgress />

        <div className="min-h-screen bg-black">

          <Navbar />

          <AnimatedRoutes />

          <Footer />

        </div>

      </MotionConfig>

    </BrowserRouter>
  );
}

export default App;
