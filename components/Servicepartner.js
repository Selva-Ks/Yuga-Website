import React, { useState, useEffect } from "react";

const cards = [
  {
    id: 1,
    description:
      "As a reliable AWS 'Select Tier' partner, we harness AWS technologies to support clients in innovating, scaling operations, improving efficiency, optimizing costs, and competing effectively in the digital world.",
    logo: "/aws.png",
    priority: true,
  },
  {
    id: 2,
    description:
      "As a prominent 'Ready' business partner with Red Hat, we enhance IT infrastructure and expedite application development. This partnership enables businesses to modernize operations, adapt to market changes, and achieve sustainable growth.",
    logo: "/redhat.png",
    priority: true,
  },
  {
    id: 3,
    description:
      "By partnering in this collaboration, businesses gain access to virtualization and cloud solutions that enhance infrastructure, streamline operations, and offer flexible scalability. Clients are empowered to accelerate growth, improve market position, and seize new opportunities.",
    logo: "/vmware.png",
    priority: true,
  },
  {
    id: 4,
    description:
      "As a trusted Check Point partner, we provide effective cybersecurity solutions that secure digital assets, protect against emerging threats, and ensure business continuity. This ensures ongoing productivity, revenue, and customer trust amidst unexpected challenges.",
    logo: "/checkpoint.png",
    priority: true,
  },
  {
    id: 5,
    description:
      "We are Accounting professional who can advice for ERP Implementation for your Business",
    logo: "/zoho.png",
    priority: true,
  },
];

const Sevicepartner = () => {
  const [expandedCard, setExpandedCard] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMouseEnter = (cardId) => {
    if (!isMobile) {
      setExpandedCard(cardId);
      setTimeout(() => setShowDescription(true), 2000);
    }
  };
  const handleMouseLeave = () => {
    if (!isMobile) {
      setExpandedCard(1);
      setShowDescription(false);
    }
  };

  return (
    <section className="w-[80%] m-auto pt-10]">
      <h1 className="text-gradient text-[32px] pt-10 pb-14 pl-16 font-semibold leading-[48px] text-center">
        Our Service Partners
      </h1>

      <div className=" flex flex-col lg:flex-row gap-1 justify-center min-h-[140px]">
        {cards.map((card) => (
          <div
            key={card.id}
            className={` md:w-1/5 flex p-4 shadow-inset-new rounded-lg ${
              isMobile || expandedCard === card.id
                ? "md:w-4/5 text-[#333]"
                : "bg-[#fff] text-black"
            } md:hover:cursor-pointer`}
            onMouseEnter={() => handleMouseEnter(card.id)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex flex-col md:flex-row justify-between items-center">
              {isMobile || expandedCard === card.id ? (
                <>
                  <img
                    src={card.logo}
                    alt={`${card.title} logo`}
                    className="w-[100px] items-center"
                  />
                  <p className="text-[16px] font-normal leading-[24px] md:w-[414px]">
                    {card.description}
                  </p>
                </>
              ) : (
                <img
                  src={card.logo}
                  alt={`${card.title} logo`}
                  className="w-[100px]"
                />
              )}
            </div>
            {isMobile || expandedCard === card.id ? (
              <></>
            ) : (
              <h2 className="mt-4 writeon text-gradient">{card.title}</h2>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sevicepartner;
