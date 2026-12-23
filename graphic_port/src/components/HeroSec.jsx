import React from 'react'
import "./HeroSec.css"
const HeroSec = () => {
  return (
    <div className="mx-auto lg:pb-42.5 lg:pt-22.5 px-5 flex flex-col items-center pb-12 pt-10">
      <h2 className="text-[#FFB57D] font-bold text-center mb-4 lg:mb-7 text-sm md:text-base ">
        Hello! I am Namrata.
      </h2>
      <h1 className="max-w-3xl w-full text-[clamp(2rem,5vw,3rem)] text-center">
        {/* max-w-166 */}I create
        <span className="text-[#EE6E0C] font-bold mr-2 ml-2">graphic</span>
        <span className="font-bold"> designs,</span>
        <br />
        <span className="relative inline-block isolate">
          <span className="serif_font relative z-10">social creatives,</span>
          <span className="absolute lg:bottom-2.5 lg:left-[-50px] lg:right-[10px] bottom-[-5px] left-[-10px] right-[2px] h-6 bg-[#FFB57D] z-0"></span>
        </span>
        <span className="font-bold text-[#EE6E0C] "> UI/UX </span>
        <span>and</span>
        <br />
        <span className="text-[#EE6E0C] font-bold ml-2">brand </span>
        <span className="font-bold">design</span>
      </h1>
      <div className="w-[72px] h-[15px] bg-[#FFB57D] mt-8"></div>
    </div>
  );
}

export default HeroSec