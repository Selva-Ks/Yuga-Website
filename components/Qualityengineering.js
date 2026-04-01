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
    title: "Assessment Planning",
    description:
      "Our expert quality engineers utilize cutting-edge technologies to rigorously assess your software's quality and deliver actionable insights to enhance its performance and reliability. Our evaluations go deeper than surface-level checks; we delve into your quality engineering processes to identify risks, bottlenecks, and inefficiencies that could be hindering your software's potential. By addressing these challenges directly, we boost overall performance, decrease defect rates, and improve customer satisfaction. This approach not only saves costs and increases efficiency but also provides you with a significant competitive advantage in the market.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Test Automation",
    description:
      "We deliver exceptional value through our deep expertise in designing and implementing robust test automation frameworks. Our solutions ensure efficient and reliable testing across diverse platforms, devices, and environments. We also provide ongoing support and maintenance for your test automation infrastructure, allowing you to easily adapt to evolving project requirements. Partnering with us reduces manual effort, speeds up testing cycles, enhances software quality, and boosts customer satisfaction. This enables you to focus on innovation and drive business growth.",
    imageSrc: vector2,
    imageSrchov: imghov1,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Quality Advisory",
    description:
      "Our Quality Advisory service provides a comprehensive view of your quality practices. We collaborate closely with you to craft effective quality assurance strategies, establish the right metrics, and implement robust quality control measures. Leverage our expertise to refine your quality processes, mitigate risks, and elevate the quality of your software applications. Partnering with us enhances customer satisfaction, boosts operational efficiency, and reduces costs. Ultimately, you gain the insights needed to make informed decisions, prioritize quality initiatives, and achieve your quality goals with greater effectiveness.",
    imageSrc: vector,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector3,
  },
  {
    title: "Process Standardization",
    description:
      "We assist in streamlining workflows, clarifying responsibilities, and implementing quality checkpoints throughout the software development lifecycle. Our experts help you achieve heightened consistency, efficiency, and quality in your development processes. This results in improved team productivity, reduced rework, and faster time-to-market. Additionally, our approach fosters efficient knowledge sharing and transfer within your teams, enabling seamless scalability as your business expands. Ultimately, this enhances customer satisfaction and drives better business outcomes.",
    imageSrc: vector2,
    imageSrchov: imghov2,
    link: "/service/",
    imagehover: Vector5,
  },
//   {
//     title: "DevOps Consulting Services",
//     description:
//       "We are committed to understanding the unique needs of our clients and guiding them in applying DevOps best practices throughout their organization. Our comprehensive DevOps consulting services include strategy and roadmap development, implementation planning, process optimization, tool selection and integration, best practice adoption, and performance and scalability support. Our expert team is dedicated to delivering DevOps training and assistance, enhancing business processes and ensuring smooth transitions.",
//     imageSrc: vector1,
//     imageSrchov: imghov,
//     link: "/service/",
//     imagehover: Vector4,
//   },
//   {
//     title: "DevOps Automation",
//     description:
//       "We specialize in DevOps automation services to help clients streamline their development and operations processes. Our advanced automation solutions empower businesses to accelerate delivery times, reduce costs, and enhance overall quality. We automate build, test, and deployment procedures to improve collaboration, ensure consistent quality, boost agility, and increase delivery speed, all while minimizing expenses.",
//     imageSrc: vector1,
//     imageSrchov: imghov,
//     link: "/service/",
//     imagehover: Vector4,
//   },
//   {
//     title: "Monitoring & Backup",
//     description:
//       "We offer proactive monitoring and comprehensive backup solutions to ensure the stability, performance, and security of critical systems and data. Utilizing advanced monitoring tools and techniques, we continuously oversee infrastructure, applications, and networks to detect and address issues before they affect business operations. Our robust backup solutions protect valuable data and provide reliable recovery options in case of data loss or system failures.",
//     imageSrc: vector1,
//     imageSrchov: imghov,
//     link: "/service/",
//     imagehover: Vector4,
//   },
//   {
//     title: "Maintenance and Support",
//     description:
//       "We prioritize data protection and system uptime for our clients. Our dedicated team offers both onsite and remote support tailored to their specific needs.\n" +
//       "Whether it’s troubleshooting issues, boosting performance, or ensuring data security, our professionals are ready to assist promptly. We also offer flexible support plans designed to meet their budget and business requirements.",
//     imageSrc: vector1,
//     imageSrchov: imghov,
//     link: "/service/",
//     imagehover: Vector4,
//   },
];

const ServiceCard = ({ title, description, imageSrc, imageSrchov, link }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="w-full lg:w-[48%] shadow-inset-new hover:shadow-inset-bottom px-5 py-7 rounded-lg  mb-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h2 className="text-[#415FF2] text-[24px]  font-semibold leading-9 text-center md:text-left">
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

const Qualityengineering = () => (
  <section className="w-[80%] m-auto pt-20">
    <h2 className="text-gradient text-center text-[32px] lg:text-3xl font-semibold leading-[48px] px-20">
      Boost Your Software Performance with Our Quality Engineering Expertise
    </h2>
    <div className="flex flex-wrap   gap-3 pt-10 ">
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

export default Qualityengineering;
