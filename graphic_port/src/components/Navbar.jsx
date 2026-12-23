import React from 'react'

const Navbar = () => {
  return (
    <div className="max-w-6xl px-5 sm:px-8 lg:px-12 py-5 md:py-7 gap-5 sm:gap-8 flex justify-between items-baseline mx-auto">
      <h4 className="font">NAMRATA</h4>
      <div className="flex items-center justify-end gap-2.5">
        <a href="#work" className="link">
          WORK
        </a>
        <a href="#contact" className="link">
          CONTACT
        </a>
      </div>
    </div>
  );
}

export default Navbar