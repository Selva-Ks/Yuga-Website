import React, { useState, useEffect } from "react";

const cards = [
  {
    id: 1,
    title: "Banking",
    description:
      "Harness secure and scalable platforms to improve operations, enhance data protection, and customize customer interactions. Our expertise and cutting-edge technologies empower your banking institution.",
    logo: "/images/py_oi_banking01.png",
    logoBlack: "/images/Bank.svg",
  },
  {
    id: 2,
    title: "Insurance",
    description:
      "Leverage secure and scalable platforms to streamline operations, enhance data security, and personalize customer experiences. We bring industry expertise with innovative technologies to empower your banking institution.",
    logo: "/images/insurance.png",
    logoBlack: "/images/insurance_1.png",
  },
  {
    id: 3,
    title: "Retail",
    description:
      "Transform your retail operations with Pirai Infotech’s advanced IT solutions. Improve customer satisfaction, streamline supply chains, and optimize inventory management for increased profitability.",
    logo: "/images/py_oi_hightech01.png",
    logoBlack: "/images/Retails.svg",
  },
  {
    id: 4,
    title: "Telecom",
    description:
      "Stay at the forefront of the evolving telecom sector with Pirai Infotech’s innovative IT solutions. Utilize next-gen networks, enhance connectivity, and deliver superior customer experiences.",
    logo: "/images/py_oi_insurance01.png",
    logoBlack: "/images/Telecom.svg",
  },

  {
    id: 5,
    title: "Engineering",
    description:
      "With Pirai Infotech, boost your engineering projects using our digital engineering, automation, and project management solutions to accelerate budgeting, productivity, and delivery.",
    logo: "/images/py_oi_engg01.png",
    logoBlack: "/images/engineering.svg",
  },
  {
    id: 6,
    title: "High Technology",
    description:
      "Employ our state-of-the-art IT solutions to scale innovation, bolster resilience, and ensure smooth growth. Pirai Infotech provides tailored solutions to revolutionize markets and empower your leadership within the industry.",
    logo: "/images/py_oi_retail01.png",
    logoBlack: "/images/High_tech.svg",
  },
];

const OurIndustries = () => {
  const [expandedCard, setExpandedCard] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-1 justify-center min-h-[280px]">
      {cards.map((card) => (
        <div
          key={card.id}
          className={`w-full flex flex-col justify-between  md:w-1/5 p-4 shadow-inset-new rounded-lg ${
            isMobile || expandedCard === card.id
              ? "md:w-4/5 home-bg-image text-[#fff]"
              : "bg-[#fff] text-black"
          } md:hover:cursor-pointer`}
          onMouseEnter={() => !isMobile && setExpandedCard(card.id)}
          onMouseLeave={() => !isMobile && setExpandedCard(1)}
        >
          <div className="flex justify-between items-center">
            {isMobile || expandedCard === card.id ? (
              <>
                <h2 className="text-xl font-bold">{card.title}</h2>
                <img
                  src={card.logoBlack}
                  alt={`${card.title} logo`}
                  className="w-12 h-12"
                />
              </>
            ) : (
              <img
                src={card.logo}
                alt={`${card.title} logo`}
                className="w-full h-24 object-contain mb-2 "
              />
            )}
          </div>
          {isMobile || expandedCard === card.id ? (
            <p className="mt-4">{card.description}</p>
          ) : (
            <h2 className="mt-4 writeon text-gradient">{card.title}</h2>
          )}
        </div>
      ))}
    </div>
  );
};

export default OurIndustries;
