import Image from "next/image";
import { useState } from "react";
import CustomButton from "./CustomButton";
import Vector5 from "../public/icons/Vector_5.svg";
import Vector4 from "../public/icons/Vector_4.svg";
import imghov from "../img/Vector-2.png";
import AIML from "../public/icons/homeicons/AIML.svg";
import App from "../public/icons/homeicons/App_Modernaization.svg";
import Cloud from "../public/icons/homeicons/Cloud_Orchestration.svg";
import Data from "../public/icons/homeicons/Data_an.svg";
import Digital from "../public/icons/homeicons/Digital_Transformation.svg";
import Erp from "../public/icons/homeicons/ERP_Implementation.svg";

const services = [
  {
    title: "AI-ML Solutions",
    description:
      "Unlock insights and drive innovation with our AI/ML services. We offer tailored solutions for data analysis, predictive modeling, and machine learning to help you make data-driven decisions and enhance your business processes.",
    imageSrc: AIML,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Data Analytics Solutions",
    description:
      "Harness the power of your data with our Data Analytics Solutions. We provide insights through advanced analytics and visualization to help you make informed decisions, optimize operations, and drive strategic growth.",
    imageSrc: Data,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "Cloud Orchestration",
    description: `We collaborate with top cloud vendors to unlock the full
    potential of cloud computing for your business. Our services
    begin with crafting a customized cloud strategy and designing an
    optimal architecture tailored to your needs. We manage a smooth
    migration process, ensuring minimal disruption and maximum
    efficiency. Post-migration, we focus on performance optimization
    to enhance operational effectiveness. We guide you through
    adopting secure and scalable cloud solutions across public,
    private, and hybrid environments. Our end-to-end support ensures
    that your cloud infrastructure is robust, secure, and adaptable
    to your evolving business requirements`,
    imageSrc: Cloud,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "ERP Implementation",
    description:
      "Our Enterprise Resource Planning (ERP) implementation services offer a comprehensive and critical process for integrating ERP systems within your organization. By leveraging our expertise, we enable enhanced efficiency, informed decision-making, and streamlined business processes, helping you achieve operational excellence.",
    imageSrc: Erp,
    link: "/service/",
    imagehover: Vector5,
  },
  {
    title: "DevOps Service",
    description: `Streamline your workflows, automate your infrastructure, and
    deploy code with ease and precision. Our solutions are designed
    to eliminate hassle, maximize efficiency, and accelerate your
    time-to-market. By optimizing your software development and
    deployment processes, we help you achieve faster delivery and
    higher quality results. Leverage our expertise to ensure that
    every stage of your development lifecycle is smooth, efficient,
    and well-integrated, driving your business forward with agility
    and speed.`,
    imageSrc: imghov,
    imageSrchov: imghov,
    link: "/service/",
    imagehover: Vector4,
  },
  {
    title: "App Modernization",
    description: `We design and develop bespoke software solutions meticulously
                crafted to fuel your growth, enhance customer experiences, and
                streamline operational efficiency. By harnessing the latest
                advancements in agile technologies and leveraging our extensive
                industry expertise, we deliver innovative IT solutions that not
                only meet but exceed your business objectives. Our approach
                ensures that each solution is tailored to address your unique
                challenges and opportunities, driving substantial and measurable
                improvements across every facet of your organization. Through
                our commitment to excellence, we enable you to achieve tangible
                results and gain a competitive edge in your industry.`,
    imageSrc: App,
    link: "/service/",
  },
  {
    title: "Digital Transformation",
    description:
      "Transform your business with our Digital Transformation services. We help you adopt cutting-edge technologies, streamline processes, and enhance customer experiences to drive growth and stay competitive in the digital age.",
    imageSrc: Digital,
    link: "/service/",
    imagehover: Vector5,
  },
  // {
  //   title: "Quality Engineering",
  //   description:
  //     "Accelerate your software development process with our proactive defect identification and resolution. Our agile methodologies and advanced solutions ensure reliable applications, enabling you to fast-track product launches and deliver innovative solutions quickly. Partner with us to stay ahead of the competition and achieve your software development goals efficiently.",
  //   imageSrc: vector2,
  //   imageSrchov: imghov1,
  //   link: "/service/",
  //   imagehover: Vector5,
  // },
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
        <div className="w-[100%] md:w-[60%] flex flex-col  justify-between md:min-h-72">
          <div>
            <p className="text-[14px] md:[14px] font-normal pt-5 text-[#283A6A] leading-[17px] text-left">
              {description}
            </p>
          </div>
          <div className="pt-2">
            <CustomButton buttonName="Know more" redirectTo={link} />
          </div>
        </div>
        <div className="md:w-[40%]">
          <Image
            src={imageSrc}
            alt={title}
            className="w-[70%] md:w-[80%] m-auto"
          />
        </div>
      </div>
    </div>
  );
};

const ServicesSection = () => (
  <section className="w-[90%] md:w-[80%] m-auto pt-20">
    <h2 className="text-gradient text-center text-[32px] lg:text-3xl font-semibold leading-[48px]">
      Our Services
    </h2>
    <p className="text-lg font-normal mt-4 text-[#283A6A] text-center leading-[27px]">
      Ignite Innovation, Efficiency, and Scalability with Our Cloud Services
    </p>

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

export default ServicesSection;
