import Image from "next/image";
import { useState } from "react";
import React from "react";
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
    title: "Cloud Security",
    description:
      "Data security is central to our cloud services. We use advanced practices like encryption and multi-factor authentication to protect your data. Our team actively monitors and mitigates risks, ensuring robust protection and preventing unauthorized access. Embrace the cloud with confidence, knowing your data is secure.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Hybrid Security",
    description:
      "In today’s fast-paced environment, agility and scalability are vital for businesses. Our hybrid cloud services blend the flexibility of public clouds with the security of private clouds. This approach allows clients to scale operations effortlessly, adapt to changing demands, and drive innovation. We also implement robust measures to keep sensitive data secure and confidential.",
    imageSrc: vector1,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector4,
  },
  {
    title: "Managed Cloud Services",
    description:
      "Our broad range of cloud services encompasses computing, storage, security, networking, and additional solutions. By leveraging our comprehensive cloud offerings, businesses can boost operational efficiency and flexibility. Pirai Infotech enables you to fully utilize cloud capabilities, providing a distinct competitive advantage in your industry.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Cloud Migration",
    description:
      "We strive to make your transition to the cloud seamless and successful. Our approach starts with a thorough assessment of your current infrastructure and applications, helping us understand your specific needs, challenges, and objectives. We then create a tailored migration plan, with our expert team guiding and supporting you throughout the process to ensure minimal disruption to your operations.",
    imageSrc: vector,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector3,
  },
  {
    title: "Multi-Cloud Management",
    description:
      "We carefully evaluate our clients' needs and develop tailored solutions to maximize their use of cloud resources. Our expert team helps select the best combination of cloud providers and services to align with their goals. Beyond implementation, we offer continuous management and monitoring to ensure optimal system performance.",
    imageSrc: vector2,
    imageSrchov: imghov2,
    link: "/service/",
    imagehover: Vector5,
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

const Cloudservice = () => (
  <section className="w-[80%] m-auto pt-20">
    <h2 className="text-gradient text-center text-[32px] lg:text-3xl font-semibold leading-[48px]">
      The Range of Cloud Enablement Services we Offer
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

export default Cloudservice;
