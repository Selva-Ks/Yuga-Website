import Image from "next/image";
import React from "react";
import quote from "../public/icons/quote-icon.svg";
import contractio from "../img/contract-io.png";
import jayaprakash from "../img/jayaprakash.png";
import prabhuram from "../img/prabhuram-selvaraj.png";
import sandesh from "../img/sandesh.png";
import steven from "../img/steven-rosen.png";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import radhakrishnan from "../img/radhakrishnan.png";

const content = [
  {
    img: radhakrishnan,
    name: "Radhakrishnan",
    description:
      "YUGA ERP has been an excellent partner in the deployment of ERP system at our company. From Development, implementation to operation, training to service and support, YUGA ERP Team has exceeded our expectations in every way.",
    page: "We are completely satisfied with the YUGA ERP and recommend it to anyone looking to improve their accounting and financial reporting functions. YUGA ERP is a Partner in our Success.",
    designation: "Finance Manager,",
    location: "Dubai",
  },
  {
    img: contractio,
    name: "Durai Devadoss",
    description:
      "You guys have been awesome to work with! Your professionalism and expertise have been top-notch. We can’t thank you enough for going above and beyond to set up our infrastructure just the way we wanted it.",
    page: "We’ve thrown a lot of changes your way, but you’ve been super flexible and adapted everything to match our vision. It’s been impressive to see how quickly you’ve implemented adjustments and made sure everything was on point. You’ve been absolute rockstars, and we truly appreciate your professionalism, responsiveness, technical expertise, and all the valuable resources you’ve provided. Thank you for everything you’ve done.",
    designation: "ContractIO Inc,",
    location: "USA",
  },
  {
    img: steven,
    name: "Steven Rosen",
    description:
      "The empathy and agility showcased by the team while implementing a critical monitoring system for us was commendable.",
    page: "My experience with Pirai was astounding. The empathy and agility showcased by the team while implementing a critical monitoring system for us was commendable. The team delivered the scope well within the expected duration. Their flexibility in accommodating the custom requirements was exemplary. I recommend Pirai as a dependable and trustworthy IT service provider.",
    designation: "CTO CIMB,",
    location: "Philippines",
  },
  {
    img: sandesh,
    name: "Sandesh",
    description:
      "Their professionalism and responsiveness have resulted in a smooth project execution process, and the top-tier resources they have recruited are phenomenal.",
    page: "Pirai Yuga has consistently produced high-quality work while adhering to project deadlines and expectations. Their professionalism and responsiveness have resulted in a smooth project execution process, and the top-tier resources they have recruited are phenomenal. They are dependable, timely, and flexible. Their developers are skilled and eager to share their ideas, even if it means challenging ours in order to achieve our goals. Overall, we are pleased with Pirai’s contribution as a technology partner.",
    designation: "MIDF - Web Application,",
    location: "Malaysia",
  },
  {
    img: prabhuram,
    name: "Prabhuram Selvaraj",
    description:
      "They understood our business priorities and transformed the legacy infrastructure into an efficient cloud design brilliantly.",
    page: "We had an amazing experience with the guys at Pirai Yuga when we had planned to adopt Cloud. They understood our business priorities and transformed the legacy infrastructure into an efficient Cloud design brilliantly. I am totally impressed with their skill, attitude, and most of all, their approach in handling their business. I will be happy to vouch for them to anyone looking for anything related to Cloud and DevOps.",
    designation: "CEO Blue Endeavour,",
    location: "UK",
  },
  {
    img: jayaprakash,
    name: "JayaPrakash Nachiannan",
    description:
      "They always delivered within the agreed timeline with uncompromised quality within budget.",
    page: "Hi, this is Jayaprakash Nachiannan, founder of Dockket.com, Ireland. Dockket is a complete retail business solution product providing end-to-end Customer Invoicing and double-entry Accounting features. Our association with Pirai as our offshore development partner started in 2019. They always delivered within the agreed timeline with uncompromised quality within budget. Their in-house trained resources with highly talented young minds are very productive and impressive.",
    designation: "Dockket Web application, ",
    location: "Ireland",
  },
];

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 3,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 2,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const Client = () => {
  return (
    <section className="pt-20 w-[100%]">
      <h2 className="text-gradient font-semibold text-[32px] leading-[48px] text-center">
        Our Clients Say
      </h2>

      <div className="pt-20">
        <Carousel
          responsive={responsive}
          infinite={true}
        >
          {content.map((item, index) => (
            <div
              key={index}
              className="box-shadow h-[500px]  flex flex-col justify-between p-[20px] rounded-[48px]"
            >
              <Image src={quote} alt="quote" className="w-[10%]" />
              <p className="text-[14px] text-[#98959B] font-normal leading-[24px] text-left">
                {item.description}
              </p>
              <p className="text-[14px] text-[#98959B] mt-1 font-normal leading-[24px] text-left">
                {item.page}
              </p>
              <div className="flex pt-5">
                <Image
                  src={item.img}
                  alt={item.name}
                  width={100}
                  height={100}
                  className=""
                />
                <div className="pt-5 pl-4">
                  <h1 className="text-[#1E1926] text-xl font-semibold leading-[30px] text-left">
                    {item.name}
                  </h1>
                  <p className="text-[16px] text-[#68656E] font-normal leading-[24px] text-left">
                    {item.designation}
                    <span className="text-[#5E2BFF] pl-1">{item.location}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default Client;
