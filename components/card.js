import Image from "next/image";
import smenu from "../public/logos/smenu.svg";
import caresoft from "../public/logos/caresoft.svg";
import blueendeavour from "../public/logos/blue-endeavour.svg";
import cadonix from "../public/logos/cadonix.svg";
import cloudmigration from "../public/logos/cloudmigration.svg";
import midf from "../public/../img/Midf-logo.png";
import digi from "../public/../img/digi.png";
import sodexo from "../public/../img/sodexo.png";
import demon from "../public/../img/demon.png";
import docket from "../public/../img/docket.png";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const content = [
  {
    img: caresoft,
    heading: "Caresoft Global Private Limited",
    description: "Cloud Migration to AWS",
  },
  {
    img: digi,
    heading: "Digi Telecommunications",
    description: "CRM Platform in AWS",
  },
  {
    img: blueendeavour,
    heading: "Blue Endeavour Ltd",
    description: "Hybrid Cloud Development",
  },
  {
    img: cadonix,
    heading: "Cadonix Software Development",
    description: "Multi Cloud Deployment",
  },
  {
    img: midf,
    heading: "MIDF Financial Services",
    description: "Monitoring Stack Implementation",
  },
  {
    img: cloudmigration,
    heading: "Contract IO Technology, Information and Internet",
    description: "Cloud Migration & Application Containerization",
  },
  {
    img: sodexo,
    heading: "Sodexo",
    description: "Micro-services Transformation & Migration to Azure",
  },
  {
    img: demon,
    heading: "Daemon Information Technology & Services",
    description: "DevOps Transformation",
  },
  {
    img: smenu,
    heading: "sMenu | Zero contact food ordering system",
    description: "Hybrid Mobile Application",
  },
  {
    img: docket,
    heading: "DocKKet | Mobile Application to digitalize documents",
    description: "Enterprise Mobile Application",
  },
];

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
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

const Card = () => {
  return (
    <section className="pt-20 w-[100%]">
      <h2 className="text-gradient font-semibold text-[32px] pb-10 leading-[48px] text-center">
        Our Projects
      </h2>

      <Carousel
        responsive={responsive}
        showDots={true}
        autoPlay={true}
        autoPlaySpeed={3000}
        className="ser-caro-card"
      >
        {content.map((item, index) => (
          <div
            key={index}
            className="flex-none mr-2 py-2 rounded-[12px] delay-500 snap-align-start text-left bg-white shadow-[1px_3px_8px_3px_rgba(0,0,0,0.10)] h-[250px]"
          >
            <Image
              src={item.img}
              alt={item.heading}
              width={140}
              height={100}
              className="m-auto"
            />
            <h1 className="font-bold text-[18px] leading-[27px] text-center text-[#283A6A]">
              {item.heading}
            </h1>
            <p className="font-light text-center text-[12px] text-[#283A6A] leading-[18px]">
              {item.description}
            </p>
          </div>
        ))}
      </Carousel>
    </section>
  );
};

export default Card;
