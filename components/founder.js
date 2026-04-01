import Image from "next/image";
import React from "react";
import Gokul from "../img/Gokul.png";
import logu from "../img/Loganathan.png";
import ugamoorthy from "../img/Ugamoorthy.png";

const content = [
  {
    img: ugamoorthy,
    name: "Ugamoorthy Thimmaiyan",
    description: `With over 20 years of experience in Finance, has excelled across the Middle East and India in industries such as IT, hospitality, travel, real estate, and audit. Adept at developing finance policies, managing accounting functions, and ensuring compliance with IFRS. Skilled in analyzing business performance, preparing successful bids, and contributing to major contract wins.
     Experienced in expanding business into new markets, identifying risks, and creating effective mitigation strategies. Proficient in coordinating with stakeholders and leading multinational teams to achieve goals. Known for a proactive, results-driven approach with a focus on strategic planning and execution.`,
    designation: "CEO - Yuga ERP",
  },
  {
    img: Gokul,
    name: "Gokul A N",
    description:
      "With over 22 years in Digital Transformation, millions have been positively impacted globally, including over 10,000 schools in Malaysia. Key contributions to Cloud R&D helped establish a successful launch foundation. Led global initiatives empowering enterprises, SMEs, and government agencies to streamline operations and optimize costs. Digitally transformed businesses in fintech, retail, telecom, engineering, and travel, supporting millions of concurrent users. Mentored hundreds of IT professionals, with many advancing to leadership roles.",
    designation: "Founder & Chairman - Pirai infotech",
  },
  {
    img: logu,
    name: "Loganathan Ranganathan",
    description:
      "With 18 years of experience, has designed and implemented modern technology solutions across various industries. Skilled in creating scalable architectures, successfully deploying complex systems, and championing emerging technologies like cloud computing and microservices. Expertise in aligning technology investments with business goals, driving innovation, reducing costs, and fostering sustained growth..",
    designation: " CEO- Pirai infotech",
  },
  
];

const Founder = () => {
  return (
    <section className="pt-10 w-[100%] bg-grad">
      <h2 className="text-[#fff] font-semibold text-[32px] leading-[48px] text-center">
        Our Founders
      </h2>

      <div className=" w-[90%] m-auto   pt-10 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {content.map((item, index) => (
          <div
            key={index}
            className="box-shadow bg-textWhite flex flex-col justify-start p-[20px] rounded-[10px]"
          >
            <div className="flex ">
              <Image
                src={item.img}
                alt={item.name}
                width={100}
                height={100}
                className="w-[100px] rounded-[100px] h-[100px] object-cover"
              />
              <div className="pt-4 pl-3">
                <h1 className="text-gradient text-[16px] font-semibold leading-[24px] text-left">
                  {item.name}
                </h1>
                <p className="text-gradient text-[14px]  font-normal leading-[21px] text-left">
                  {item.designation}
                </p>
              </div>
            </div>
            <p className=" text-[14px] text-[#283A6A] pt-6 font-normal leading-[24px] text-left">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Founder;
