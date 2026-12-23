import React from 'react'

const Footer = () => {
  return (
    <div className="flex-col items-center justify-center text-center pb-60">
      <h3 className="text-center">
        I am
        <span className="relative inline-block isolate">
          <span className="serif_font italic ml-2 tracking-wider relative z-10">
            OPEN
          </span>
          <span className="absolute bottom-[-3px] left-[10px] right-[-10px] h-6 bg-[#FFB57D] z-0"></span>
        </span>
        <br />
        for full / part time or freelancing
      </h3>
      <a
        href="mailto:namratalilaria29@gmail.com"
        type="mail"
        className="serif_font tracking-wider"
      >
        namratalilaria29@gmail.com
      </a>
      {/* <div className="w-[72px] h-[15px] bg-[#FFB57D] mt-8"></div> */}
    </div>
  );
}

export default Footer