import React, { useEffect, useRef } from "react";
import Image from "next/image";


import lifeofpirai6 from "../img/lifeofpirai6.jpg";
import lifeofpirai7 from "../img/lifeofpirai7.jpg";
import lifeofpirai8 from "../img/lifeofpirai8.jpg";
import lifeofpirai9 from "../img/lifeofpirai9.jpg";
import lifeofpirai10 from "../img/lifeofpirai10.jpg";
import lifeofpirai11 from "../img/lifeofpirai11.png";
import lifeofpirai12 from "../img/lifeofpirai12.jpg";
import lifeofpirai15 from "../img/lifeofpirai15.jpg";


const Sliders = () => {
  return (
    <>
      <section>
        <div className="logos overflow-hidden bg-white relative">
          <div className="flex pb-8 gap-2">
            <Image
              src={lifeofpirai6}
              className="w-[20%] h-auto object-cover"
              alt="lifeofpirai6"
            />
            <Image
              src={lifeofpirai7}
              className="w-[30%] h-auto object-cover"
              alt="lifeofpirai7"
            />
            <Image
              src={lifeofpirai8}
              className="w-[20%] h-auto object-cover"
              alt="lifeofpirai8"
            />
            <Image
              src={lifeofpirai9}
              className="w-[20%] h-auto object-cover"
              alt="lifeofpirai9"
            />
          </div>
          <div className="flex pb-8 gap-2">
            <Image
              src={lifeofpirai10}
              className="w-[20%] h-auto object-cover"
              alt="lifeofpirai10"
            />
            <Image
              src={lifeofpirai11}
              className="w-[20%] h-auto object-cover"
              alt="lifeofpirai11"
            />
            <Image
              src={lifeofpirai12}
              className="w-[20%] h-auto object-cover"
              alt="lifeofpirai12"
            />
              <Image
              src={lifeofpirai15}
              className="w-[20%] h-auto object-cover"
              alt="lifeofpirai15"
            />
          </div>

          {/* <Image src={lifepirai4} className="slider-image h-[250px] w-[400px] mr-5" alt='pirai-images'/> */}
        </div>
      </section>
    </>
  );
};

export default Sliders;
