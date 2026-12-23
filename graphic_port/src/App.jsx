import React from "react";
import Navbar from "./components/Navbar";
import Card from "./components/Card";
// import Projects from "./projects"
import poster1 from "./assets/poster1.png";
import poster2 from "./assets/poster2.png";
import poster3 from "./assets/poster3.png";
import poster4 from "./assets/poster4.png";
import poster5 from "./assets/poster5.png";
import poster6 from "./assets/poster6.png";
import poster7 from "./assets/poster7.png";
import poster8 from "./assets/poster8.png";
import poster9 from "./assets/poster9.png";
import poster10 from "./assets/poster10.png";
import poster11 from "./assets/poster11.png";
import poster12 from "./assets/poster12.png";
import poster13 from "./assets/poster13.png";
import poster14 from "./assets/poster14.png";
import HeroSec from "./components/HeroSec";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import Footer from "./components/Footer";

const projects = [
  {
    image: poster1,
    title: "Modern blend posts",
    category: "Social media carousels",
  },
  {
    image: poster2,
    title: "Covers and Banners",
    category: "Social Creative",
  },
  {
    image: poster3,
    title: "A restaurant poster",
    category: "Poster",
  },
  {
    image: poster5,
    title: "Enhanced visuals",
    category: "A Redesigned post",
  },
  {
    image: poster4,
    title: "Fashion carousels",
    category: "Instagram carousels",
  },
  {
    image: poster8,
    title: "Balanced covers",
    category: "Social Creative",
  },

  {
    image: poster7,
    title: "Lead Magnets & course pdfs",
    category: "Graphic Design",
  },
  {
    image: poster6,
    title: "A kids workbook",
    category: "Graphic Design",
  },
  {
    image: poster9,
    title: "Visual identity templates",
    category: "Graphic Design",
  },
  {
    image: poster10,
    title: "Visual identity templates",
    category: "Graphic Design",
  },

  {
    image: poster11,
    title: "Lead magnet & workbooks",
    category: "Graphic Design",
  },

  {
    image: poster14,
    title: "Campaign & launching banners",
    category: "Social creatives",
  },

];

const App = () => {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5 }}>
      <div className="mx-auto min-h-screen 2xl:px-36 px-6">
        <Navbar />
        <div className="flex items-center justify-center ">
          <HeroSec />
        </div>

        <div
          className=" grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 gap-x-22 gap-y-14 pb-60 pt-20 lg:gap-x-42 lg:gap-y-14"
          id="work"
        >
          {projects.map((project, index) => (
            <Card
              key={index}
              image={project.image}
              title={project.title}
              category={project.category}
            />
          ))}
        </div>

        <div id="contact">
          <Footer />
        </div>
      </div>
    </ReactLenis>
  );
};

export default App;
