import React, { useState, useEffect } from "react";
import java from "../public/service-application/java.svg";
import oracle from "../public/service-application/oracle.svg";
import flutter from "../public/service-application/flutter.svg";
import figma from "../public/service-application/figma.svg";
import mongodb from "../public/service-application/mongodb.svg";
import xcode from "../public/service-application/xcode.svg";
import vscode from "../public/service-application/vscode.svg";
import postgresql from "../public/service-application/postgresql.svg";
import restapi from "../public/service-application/restapi.svg";
import Arrowico from "../img/ph_arrow-up-bold.svg";
import Image from "next/image";

const logosData = {
  "DevOps Service": [java, oracle, flutter],
  "Application Service": [figma, mongodb, xcode],
  "Cloud Enablement": [vscode, postgresql, restapi],
  "Quality Engineering": [vscode, postgresql, restapi],
};

const MenuWithLogos = () => {
  const [activeMenu, setActiveMenu] = useState("DevOps Service");

  useEffect(() => {
    const logos = document.querySelectorAll(".animate-reveal");
    logos.forEach((el, index) => {
      el.style.animation = `fall ${2 + index * 0.5}s ease-in-out infinite`;
      el.style.animationDelay = `${index * 0.5}s`;
    });
  }, [activeMenu]);

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-2/4 bg-white flex justify-center items-center shadow-inset-new h-[300px] relative overflow-hidden rounded-[20px] mr-5">
        <div className="absolute inset-0 flex justify-center items-end p-4">
          <div className="relative w-full h-full">
            {logosData[activeMenu].map((logo, index) => {
              // Determine position based on index
              let position = "top-0";
              if (index === 1) position = "top-1/2 left-1/2 -translate-x-1/2";
              else if (index === 2) position = "top-0 right-0";

              return (
                <div
                  key={index}
                  className={`absolute ${position} animate-reveal`}
                >
                  <img
                    src={logo.src}
                    alt={`Logo ${index + 1}`}
                    className="opacity-1"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="w-1/4 bg-gray-800 text-white flex flex-col items-center py-10">
        {Object.keys(logosData).map((menu) => (
          <button
            key={menu}
            className={`w-full cursor-pointer flex items-center text-[#415FF2] text-[16px] font-[400] transition-colors duration-300 bg-[#fff] px-3 py-5 justify-between group hover:rounded-md hover:shadow-inset-new ${
              activeMenu === menu ? "bg-grad text-[#fff] rounded-md" : ""
            }`}
            onClick={() => handleMenuClick(menu)}
          >
            {menu}
            <Image
              src={Arrowico}
              alt="TopBanner"
              className={`ml-2 transition-transform duration-300 group-hover:rotate-45 border-[#415FF2] border-[1px] group-hover:border-0 rounded-[50px] ${
                activeMenu === menu ? "border-[#fff]" : ""
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuWithLogos;
