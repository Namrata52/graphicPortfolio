import React from "react";

const Card = ({ image, title, category }) => {
  return (
    <div className="card-animate w-full flex-col items-start justify-between max-w-124">
      <div className="w-full  overflow-hidden">
        {/* aspect-[1.13/1] in div if you want square boxes */}
        <img
          src={image}
          alt="ProjectImageHere"
          className="max-w-124 w-full h-full object-cover"
        ></img>
      </div>

      <div>
        <h4 className="mt-4 font-normal">{title}</h4>

        <p className="serif_font mt-3 caption tracking-widest uppercase ">
          {category}
        </p>
      </div>
    </div>
  );
};

export default Card;
