import Image from "next/image";
import { useState } from "react";
import React from 'react';
import CustomButton from "./CustomButton";
import vector from "../public/icons/Vector-icon.svg";
import vector1 from "../public/icons/Vector-icon1.svg";
import vector2 from "../public/icons/Vector-icon2.svg";
import Vector5 from "../public/icons/Vector_5.svg";
import Vector3 from "../public/icons/Vector_3.svg";
import Vector4 from "../public/icons/Vector_4.svg";
import imghov from "../img/Vector-2.png";
import imghov1 from "../img/Vector-4.png";
import imghov2 from "../img/Group_1.png";

const services = [
  {
    title: "Application Development",
    description:
      "We create intuitive, user-friendly applications tailored to your specific business needs. Utilizing the latest technologies and agile methodologies, we deliver solutions that are robust, scalable, and designed for the future. Our agile approach accelerates development cycles, enabling you to swiftly adapt to market changes and maintain a competitive edge. Our innovative applications enhance customer experiences, streamline processes, and optimize resource allocation, driving greater productivity and cost efficiency.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Application Modernization",
    description:
      "Our experts harness cutting-edge technologies and modern architectures to revamp your outdated applications into high-performing, scalable solutions. Enjoy faster response times, engaging user experiences, and seamless adaptation to market demands. We facilitate effortless integration with other systems, platforms, and services, enabling real-time collaboration and streamlined data sharing. Our holistic application modernization solutions enhance agility, reduce costs, and maximize your return on investment.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Application Integration",
    description:
      "We excel in seamlessly connecting disparate systems, data, and workflows. With our application integration expertise, you eliminate manual data entry, minimize errors, and enhance data accuracy and consistency across your organization. This not only saves time and reduces costs but also allows you to concentrate on strategic initiatives and high-value tasks. Our customized integration solutions provide you with real-time access to critical information, empowering better decision-making and setting us apart in the industry.",
    imageSrc: vector,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector3,
  },
  {
    title: "Application Security Services",
    description:
      "We proactively identify and address vulnerabilities in your applications to minimize downtime and ensure seamless operations. Our experts employ a multi-layered security strategy, including rigorous code reviews, penetration testing, and comprehensive vulnerability assessments. We continuously monitor and apply security patches to keep your applications current and protected. Partner with us to build customer trust, enhance your reputation, and strengthen your brand value through robust application security.",
    imageSrc: vector2,
    imageSrchov: imghov2,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Application Management",
    description:
      "Our application management service takes care of all technical elements, including system upgrades, troubleshooting, and performance enhancements. We continuously oversee and fine-tune your applications to ensure they operate efficiently, with minimal downtime and optimal productivity. By delegating application management to us, you benefit from enhanced stability, improved user experiences, and fewer operational interruptions, allowing you to focus on your primary business functions with ease.",
    imageSrc: vector1,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector4,
  },
];

const ServiceCard = ({ title, description, imageSrc, imageSrchov, link }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="w-full lg:w-[48%] shadow-inset-new hover:shadow-inset-bottom px-5 py-7 rounded-lg  mb-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h2 className="text-[#415FF2] text-[24px] font-semibold leading-9 text-center md:text-left">
        {title}
      </h2>
      <div className=" flex flex-col md:flex-row items-center">
        <div className="w-[60%] flex flex-col  justify-between min-h-72">
          <div>
            <p className="text-[14px] md:[14px] font-normal pt-5 text-[#283A6A] leading-[17px] text-left">
              {description}
            </p>
          </div>
          <div className="pt-5">
            <CustomButton buttonName="Know more" redirectTo={link} />
          </div>
        </div>
        <div className="md:w-[40%]">
          <Image
            src={isHovered ? imageSrchov : imageSrc}
            alt={title}
            className="md:w-[80%] m-auto"
          />
        </div>
      </div>
    </div>
  );
};

const Application = () => (
  <section className="w-[80%] m-auto pt-20">
    <h2 className="text-gradient text-center text-[32px] lg:text-3xl font-semibold leading-[48px]">
      How Can Our Application Services Drive Your Business Forward
    </h2>
    <div className="flex flex-wrap gap-3 pt-10 ">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          title={service.title}
          description={service.description}
          imageSrc={service.imageSrc}
          imageSrchov={service.imageSrchov}
          link={service.link}
        />
      ))}
    </div>
  </section>
);

export default Application;
