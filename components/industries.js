import React, { useState } from "react";
import Image from "next/image";
import inds_insurence from "../img/inds_insurence.svg";
import inds_insurence_hov from "../img/inds_insurence_hov.svg";
import inds_banking from "../img/inds_banking.svg";
import inds_banking_hov from "../img/inds_banking_hov.svg";
import inds_engineering from "../img/inds_engineering.svg";
import inds_engineering_hov from "../img/inds_engineering_hov.svg";
import inds_ht from "../img/inds_ht.svg";
import inds_ht_hov from "../img/inds_ht_hov.svg";
import inds_retail from "../img/inds_retail.svg";
import inds_retail_hov from "../img/inds_retail_hov.svg";
import CustomButton from "./CustomButton";

const content = [
  {
    img: inds_insurence,
    imghover: inds_insurence_hov,
    name: "Insurance",
    description:
      "Our IT solutions drive efficiency and innovation in insurance through advanced analytics, robust cybersecurity, and AI integration. We enhance fraud detection, optimize operations, and transform customer experiences with seamless claims processing and personalized interactions.",
    button: "Contact",
  },
  {
    img: inds_banking,
    imghover: inds_banking_hov,
    name: "Banking",
    description:
      "Leverage secure and scalable platforms to streamline operations, enhance data security, and personalize customer experiences. We bring industry expertise with innovative technologies to empower your banking institution.",
    button: "Contact",
  },
  {
    img: inds_engineering,
    imghover: inds_engineering_hov,
    name: "Engineering",
    description: `Pirai Infotech can help you take your engineering projects to greater heights. Our digital engineering, automation, and collaborative project management tools can accelerate your teams’ budgeting, productivity, and project delivery.`,
    button: "Contact",
  },
  {
    img: inds_ht,
    imghover: inds_ht_hov,
    name: "High Technology",
    description: `Leverage our high-tech IT solutions to scale your innovation, enhance your business resilience and grow uninterruptedly. Pirai Infotech offers customized solutions to disrupt markets and powers you to become a leader within your industry.`,
    button: "Contact",
  },
  {
    img: inds_retail,
    imghover: inds_retail_hov,
    name: "Retail",
    description: `Pirai Infotech can help you revolutionize your retail operations with its cutting-edge IT solutions. Enhance customer experiences, streamline supply chains, and optimize inventory management for increased profitability.`,
    button: "Contact",
  },
];

const Industries = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <>
      {content.map((item, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row justify-around pt-20"
        >
          <div
            className="px-[15%] w-full md:w-[45%] py-[10%] border-[#f0ecec] rounded-[10%] border-[1px]"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Image
              src={hoveredIndex === index ? item.imghover : item.img}
              alt={item.name}
              className="w-full"
            />
          </div>
          <div className="md:w-[46%] mt-16">
            <h2
              id={item.name.toLowerCase().replace(/ /g, "-")}
              className="text-gradient text-2xl font-semibold leading-9 text-left"
            >
              {item.name}
            </h2>
            <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
              {item.description}
            </p>
            <div className="pt-10 md:pt-16">
              <CustomButton buttonName={item.button} redirectTo="/cloud" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Industries;
