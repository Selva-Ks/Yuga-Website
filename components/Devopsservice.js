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
    title: "Assessment & Strategy Planning",
    description:
      "We conduct a comprehensive assessment of your existing culture, organizational structure, and technical capabilities. Based on this evaluation, we develop a tailored plan to foster a customer-centric culture, enhance operational efficiency, and optimize practices.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Continuous Integration & Deployment",
    description:
      "Our CI/CD solutions streamline the integration and deployment of code, accelerating software development cycles. By automating the build, test, and deployment processes, we enable our clients to deliver high-quality applications swiftly and with greater reliability.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Infrastructure Management",
    description:
      "Our team excels in managing complex IT infrastructures and custom requirements. We empower clients to streamline and automate their infrastructure management with comprehensive solutions, including provisioning, configuration, monitoring, and security enablement.",
    imageSrc: vector,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector3,
  },
  {
    title: "Configuration Management",
    description:
      "We provide robust solutions for effective management and control of IT infrastructure configurations. Our experienced team utilizes industry-leading practices and tools to ensure consistency, traceability, and efficiency throughout the configuration lifecycle. With our configuration management services, clients can enhance system stability, minimize errors, and accelerate deployment processes.",
    imageSrc: vector2,
    imageSrchov: imghov2,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "DevOps Consulting Services",
    description:
      "We are committed to understanding the unique needs of our clients and guiding them in applying DevOps best practices throughout their organization. Our comprehensive DevOps consulting services include strategy and roadmap development, implementation planning, process optimization, tool selection and integration, best practice adoption, and performance and scalability support. Our expert team is dedicated to delivering DevOps training and assistance, enhancing business processes and ensuring smooth transitions.",
    imageSrc: vector1,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector4,
  },
  {
    title: "DevOps Automation",
    description:
      "We specialize in DevOps automation services to help clients streamline their development and operations processes. Our advanced automation solutions empower businesses to accelerate delivery times, reduce costs, and enhance overall quality. We automate build, test, and deployment procedures to improve collaboration, ensure consistent quality, boost agility, and increase delivery speed, all while minimizing expenses.",
    imageSrc: vector1,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector4,
  },
  {
    title: "Monitoring & Backup",
    description:
      "We offer proactive monitoring and comprehensive backup solutions to ensure the stability, performance, and security of critical systems and data. Utilizing advanced monitoring tools and techniques, we continuously oversee infrastructure, applications, and networks to detect and address issues before they affect business operations. Our robust backup solutions protect valuable data and provide reliable recovery options in case of data loss or system failures.",
    imageSrc: vector1,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector4,
  },
  {
    title: "Maintenance and Support",
    description:
      "We prioritize data protection and system uptime for our clients. Our dedicated team offers both onsite and remote support tailored to their specific needs.\n" +
      "Whether it’s troubleshooting issues, boosting performance, or ensuring data security, our professionals are ready to assist promptly. We also offer flexible support plans designed to meet their budget and business requirements.",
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
      <h2 className="text-[#415FF2] text-[24px] text-center font-semibold leading-9 md:text-left">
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

const Devopsservice = () => (
  <section className="w-[80%] m-auto pt-20">
    <h2 className="text-gradient text-center text-[32px] lg:text-3xl font-semibold leading-[48px]">
      DevOps Services we provide
    </h2>
    <div className="flex flex-wrap   gap-3 pt-10 ">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          title= {service.title}
          description={service.description}
          imageSrc={service.imageSrc}
          imageSrchov={service.imageSrchov}
          link={service.link}
        />
      ))}
    </div>
  </section>
);

export default Devopsservice;
