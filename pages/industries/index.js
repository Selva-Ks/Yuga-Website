import React from "react";
import Header from "@/components/Header";
import Image from "next/image";
import Footer from "@/components/Footer";
import Form from "@/components/Form";
import Link from "next/link";
import Head from "next/head";
import { useState } from "react";
import growth from "../../public/icons/Growth-icon.svg";
import idealock from "../../public/icons/Idea-Unlock.svg";
import people from "../../public/icons/peoples.svg";
import inds_insurence from "../../img/inds_insurence.svg";
import inds_insurence_hov from "../../img/inds_insurence_hov.svg";
import inds_banking from "../../img/inds_banking.svg";
import inds_banking_hov from "../../img/inds_banking_hov.svg";
import inds_engineering from "../../img/inds_engineering.svg";
import inds_engineering_hov from "../../img/inds_engineering_hov.svg";
import inds_ht from "../../img/inds_ht.svg";
import inds_ht_hov from "../../img/inds_ht_hov.svg";
import inds_tc from "../../img/inds_tc.svg";
import inds_tc_hov from "../../img/inds_tc_hov.svg";
import inds_retail from "../../img/inds_retail.svg";
import inds_retail_hov from "../../img/inds_retail_hov.svg";
import CustomButton from "@/components/CustomButton";
import Growthicon from "../../public/icons/Growth_1.svg";
import peopleicon from "../../public/icons/peoples_1.svg";
import ideaunlock from "../../public/icons/IdeaUnlock_1.svg";
import contentData from "../../components/data/RecentBlogs.json";
import RecentBlogs from "../../components/RecentBlogs";
import { useRouter } from "next/router";

function Industries() {
  const [showBot, setShowBot] = useState(false);
  const [isimg1Hovered, setimg1IsHovered] = useState(false);
  const [isimg2Hovered, setimg2IsHovered] = useState(false);
  const [isimg3Hovered, setimg3IsHovered] = useState(false);
  const [imageSrc, setImageSrc] = useState(inds_insurence);
  const [imageSrc1, setImageSrc1] = useState(inds_banking);
  const [imageSrc2, setImageSrc2] = useState(inds_engineering);
  const [imageSrc3, setImageSrc3] = useState(inds_ht);
  const [imageSrc4, setImageSrc4] = useState(inds_tc);
  const [imageSrc5, setImageSrc5] = useState(inds_retail);

  const router = useRouter();
  const currentURL = router.asPath.replace(/^\/+|\/+$/g, "");

  const toggleBot = () => {
    setShowBot((prev) => !prev);
  };
  return (
    <>
      <Head>
        <title>Tailored IT Solutions for Industries | Pirai Infotech</title>
        <meta
          name="description"
          content="Explore Industry-specific Cloud Solutions at Pirai Infotech. From Banking to Telecom, unlock growth and Innovation with our customized IT services."
        />
        <meta
          name="keywords"
          content="Tailored IT Solutions, Banking, Telecom, Engineering, Fintech, Edutech, High Technology, 
          Banking cloud solutions, Advanced analytics, Enhanced security, Risk management, AI capabilities,
          Engineering firms, Cloud solutions, Project management,
          High Technology, e-Learning, e-Commerce, Live Enterprise framework,
          Cloud solutions, Retail industry, Future trends, Data-driven insights,
          Telecom Industry, Cloud Solutions, Network Performance"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/industries/" />
      </Head>
      <Header />

      <section className="relative mx-auto h-[500px] w-[100%] lg:w-[80%] mt-[10%] ">
        <div className="absolute inset-0 overflow-hidden rounded-[30px]">
          <video
            className="w-full h-full object-cover m-auto "
            autoPlay
            muted
            loop
          >
            <source src="/images/service_page_top_vid.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="relative z-10 text-center top-[25%]">
          <h1 className="text-gradient text-[26px] md:text-[42px] font-semibold leading-[63px]">
            Transform Your <br /> Industry with Cloud Solutions
          </h1>
          <p className="font-normal text-[#283A6A] text-lg mt-5 sm:text-center lg:w-[50%] m-auto">
            At Pirai Yuga, we tailor IT solutions to meet the unique challenges
            of each industry.
          </p>
          <div className="pt-[20px] flex justify-center">
            <CustomButton buttonName="Contact Us" redirectTo="/contact-us" />
          </div>
        </div>
      </section>

      {/* ---------------------------- industry experience with cloud solutions ---------------------- */}

      {/* <section className="lg:mt-[180px] md:mt-[120px] mt-[50px]">
        <div className="container m-auto w-[90%]">
          <div className=" bg-textDarkBlue lg:px-0 order-1 py-[30px] rounded-3xl">
            <h2 className="lg:text-[36px] lg:px-10 md:text-3xl text-[20px] lg:leading-[45px] text-center lg:text-left   text-textWhite font-semibold">
              Redefine Your Industry Experiences With
              <span className="text-bgPrimaryRed text-[22px] block">
                {" "}
                Our Customized Cloud Solutions
              </span>
            </h2>
            <div className="lg:flex mt lg:items-center lg:justify-around ">
              <div
                className="2xl:w-[30%] 2xl:my-6  hidden lg:block lg:mt-[36px]  
              lg:mb-[0px] lg:w-[60%]  xl:w-[60%] "
              >
                <Image
                  src={industriesExperienece}
                  alt="Banner"
                  className="2xl:ml-[50px] xl:ml-[40px]  lg:order-2 !order-last mx-auto"
                />
              </div>
              <div
                className="text-textWhite text-[16px] lg:text-[20px] 2xl:w-[990px]  font-normal  mx-auto
                 px-[10px] lg:ml-[50px] mt-[40px] xl:w-[100%] lg:w-[100%] "
              >
                <p className="lg:py-[10px] text-center  lg:text-left ">
                  At Pirai Infotech, we recognize that each industry presents
                  unique challenges and demands. That&apos;s why we deliver
                  tailored IT solutions that empower businesses across diverse
                  sectors. Most of us come from different IT backgrounds. We
                  combine our knowledge of various industries and the latest
                  cloud technology to create fully connected systems that solve
                  specific business challenges and drive growth.
                </p>
                <p className="py-[10px] text-center lg:text-left ">
                  Our team of experts has the know-how of the latest technology
                  and cloud developments. Working closely with our clients in
                  different industries has empowered us with valuable industry
                  insights that allow us to offer solutions that not only
                  address current industry needs but also anticipate future
                  demands. This helps us create IT infrastructures that are
                  built on technology that is future-ready and can be modified
                  with relative ease as the business changes or grows.
                </p>
              </div>
              <div
                className="2xl:w-[30%] 2xl:my-6 lg:hidden lg:mt-[36px]  
              lg:mb-[0px] lg:w-[60%]  xl:w-[60%] "
              >
                <Image
                  src={industriesExperienece}
                  alt="Banner"
                  className="2xl:ml-[50px] xl:ml-[40px]  lg:order-2 !order-last mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <section className="w-[80%] m-auto pt-20">
        <div className="bg-grad rounded-[50px] px-[2%] py-[3%] text-center">
          <h2 className="font-semibold text-[32px] pt-5 leading-[48px] text-[#FFFFFF]">
            Reinvent Business-IT Alignment With Pirai Yuga
          </h2>
          <p className="text-[18px] font-normal text-[#EFF0F4] leading-[27px] text-center">
            Our Customized Cloud Solutions
          </p>

          <p className="text-[#EFF0F4] text-[18px] p-5 font-normal">
            At Pirai Yuga, we recognize that each industry presents unique
            challenges and demands. That&apos;s why we deliver tailored IT
            solutions that empower businesses across diverse sectors. Most of us
            come from different IT backgrounds. We combine our knowledge of
            various industries and the latest cloud technology to create fully
            connected systems that solve specific business challenges and drive
            growth.
          </p>
          <p className="text-[#EFF0F4] text-[18px] p-5 font-normal">
            Our team of experts has the know-how of the latest technology and
            cloud developments. Working closely with our clients in different
            industries has empowered us with valuable industry insights that
            allow us to offer solutions that not only address current industry
            needs but also anticipate future demands. This helps us create IT
            infrastructures that are built on technology that is future-ready
            and can be modified with relative ease as the business changes or
            grows.
          </p>
        </div>
      </section>

      <section className="w-[90%] md:w-[80%] m-auto pt-10">
        <h3 className=" text-gradient text-[24px] md:text-[32px] font-semibold leading-[40px] text-center">
          Through our innovative and reliable industry - wide solutions, we help
          our clients
        </h3>
        <p className="text-[18px] font-normal  text-[#283A6A] leading-7 text-center">
          Partner with Pirai Yuga to drive growth, foster innovation, and shape
          the future of your industry.
        </p>

        <div className="flex flex-col lg:flex-row justify-between gap-[7px] w-[100%] pt-10 text-center">
          <div
            className="flex-1   hover:shadow-inset-bottom  content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]"
            onMouseEnter={() => setimg1IsHovered(true)}
            onMouseLeave={() => setimg1IsHovered(false)}
          >
            <div className="flex flex-col mt-10 items-center">
              <Image
                src={isimg1Hovered ? Growthicon : growth}
                className="text-[#ABABAF]"
              />
            </div>
            <h5 className=" text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Drive growth and enhance operational efficiency
            </h5>
          </div>
          <div
            className="flex-1   hover:shadow-inset-bottom  content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]"
            onMouseEnter={() => setimg2IsHovered(true)}
            onMouseLeave={() => setimg2IsHovered(false)}
          >
            <div className="flex  flex-col mt-10 items-center">
              <Image
                src={isimg2Hovered ? ideaunlock : idealock}
                alt="idealock"
                className="text-[#ABABAF]"
              />
            </div>
            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Propel you to become an industry leader
            </h5>
          </div>
          <div
            className="flex-1   hover:shadow-inset-bottom  content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]"
            onMouseEnter={() => setimg3IsHovered(true)}
            onMouseLeave={() => setimg3IsHovered(false)}
          >
            <div className="flex  flex-col mt-10 items-center">
              <Image src={isimg3Hovered ? peopleicon : people} className="" />
            </div>
            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6  font-normal">
              Unlock the full potential of your industry
            </h5>
          </div>
        </div>
      </section>

      {/* -----------------------------------------Working Process -------------------------------- */}

      {/* ----------------------------------------------insurance ------------------------------------------ */}

      <section
        className="w-[80%] m-auto"
        onMouseEnter={() => setImageSrc(inds_insurence_hov)}
        onMouseLeave={() => setImageSrc(inds_insurence)}
      >
        <div className="flex flex-col md:flex-row justify-around pt-20">
          <div
            className="px-[15%] w-full md:w-[45%]
            py-[10%] border-[#f0ecec] rounded-[10%] border-[1px]"
          >
            <Image src={imageSrc} alt="insurance" className="w-full" />
          </div>
          <div className="md:w-[46%] mt-16">
            <h2
              id="insurance"
              className="text-gradient text-2xl font-semibold leading-9 text-left"
            >
              Insurance
            </h2>
            <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
              Our IT solutions drive efficiency and innovation in insurance
              through advanced analytics, robust cybersecurity, and AI
              integration. We enhance fraud detection, optimize operations, and
              transform customer experiences with seamless claims processing and
              personalized interactions.
            </p>
            <div className="pt-10 md:pt-16">
              <CustomButton buttonName="Contact us" redirectTo="/cloud" />
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------- banking ------------------------------------------- */}

      <section
        className="w-[80%] m-auto"
        onMouseEnter={() => setImageSrc1(inds_banking_hov)}
        onMouseLeave={() => setImageSrc1(inds_banking)}
      >
        <div className="flex flex-col md:flex-row justify-around pt-20">
          <div className="md:w-[46%] mt-16">
            <h2
              id="banking"
              className="text-gradient text-2xl font-semibold leading-9 text-left"
            >
              Banking
            </h2>
            <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
              Leverage secure and scalable platforms to streamline operations,
              enhance data security, and personalize customer experiences. We
              bring industry expertise with innovative technologies to empower
              your banking institution.
            </p>
            <div className="pt-16 pb-10 md:pb-0">
              <CustomButton buttonName="Contact us" redirectTo="/cloud" />
            </div>
          </div>
          <div
            className="px-[15%] w-full md:w-[50%]
            py-[10%] border-[#f0ecec] rounded-[10%] border-[1px]"
          >
            <Image src={imageSrc1} alt="banking" className="w-full" />
          </div>
        </div>
      </section>

      {/* --------------------------------------engineering -------------------------------------------------------- */}

      <section
        className="w-[80%] m-auto"
        onMouseEnter={() => setImageSrc2(inds_engineering_hov)}
        onMouseLeave={() => setImageSrc2(inds_engineering)}
      >
        <div className="flex flex-col md:flex-row justify-around pt-20">
          <div
            className="px-[15%] w-full md:w-[45%]
            py-[10%] border-[#f0ecec] rounded-[10%] border-[1px]"
          >
            <Image src={imageSrc2} alt="engineering" className="w-full" />
          </div>
          <div className="md:w-[46%] mt-16">
            <h2
              id="engineering"
              className="text-gradient text-2xl font-semibold leading-9 text-left"
            >
              Engineering
            </h2>
            <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
              Pirai Yuga can help you take your engineering projects to greater
              heights. Our digital engineering, automation, and collaborative
              project management tools can accelerate your teams’ budgeting,
              productivity, and project delivery.
            </p>
            <div className="pt-10 md:pt-16">
              <CustomButton buttonName="Contact us" redirectTo="/cloud" />
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------technology -------------------------------------------------- */}

      <section
        className="w-[80%] m-auto"
        onMouseEnter={() => setImageSrc3(inds_ht_hov)}
        onMouseLeave={() => setImageSrc3(inds_ht)}
      >
        <div className="flex flex-col md:flex-row justify-around pt-20">
          <div className="md:w-[46%] mt-16">
            <h2
              id="hightech"
              className="text-gradient text-2xl font-semibold leading-9 text-left"
            >
              High Technology
            </h2>
            <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
              Leverage our high-tech IT solutions to scale your innovation,
              enhance your business resilience and grow uninterruptedly. Pirai
              Infotech offers customized solutions to disrupt markets and powers
              you to become a leader within your industry.
            </p>
            <div className="pt-16 pb-10 md:pb-0">
              <CustomButton buttonName="Contact us" redirectTo="/cloud" />
            </div>
          </div>
          <div
            className="px-[15%] w-full md:w-[50%]
            py-[10%] border-[#f0ecec] rounded-[10%] border-[1px]"
          >
            <Image src={imageSrc3} alt="technology" className="w-full" />
          </div>
        </div>
      </section>

      {/* -------------------------------------------- Telecom -------------------------------------- */}

      <section
        className="w-[80%] m-auto"
        onMouseEnter={() => setImageSrc4(inds_tc_hov)}
        onMouseLeave={() => setImageSrc4(inds_tc)}
      >
        <div className="flex flex-col md:flex-row justify-around pt-20">
          <div
            className="px-[15%] w-full md:w-[50%]
            py-[10%] border-[#f0ecec] rounded-[10%] border-[1px]"
          >
            <Image src={imageSrc4} alt="telecom" className="w-full" />
          </div>
          <div className="md:w-[46%] mt-16">
            <h2
              id="telecom"
              className="text-gradient text-2xl font-semibold leading-9 text-left"
            >
              Telecom
            </h2>
            <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
              Pirai Yuga innovative IT solutions can help you stay at the
              forefront of the rapidly evolving telecom industry. Harness the
              power of next-generation networks, enable seamless connectivity,
              and deliver exceptional customer experiences.
            </p>
            <div className="pt-16 pb-10 md:pb-0">
              <CustomButton buttonName="Contact us" redirectTo="/cloud" />
            </div>
          </div>
        </div>
      </section>

      {/* -----------------------------------------------------Retail ------------------------------ */}

      <section
        className="w-[80%] m-auto"
        onMouseEnter={() => setImageSrc5(inds_retail_hov)}
        onMouseLeave={() => setImageSrc5(inds_retail)}
      >
        <div className="flex flex-col md:flex-row justify-around pt-20">
          <div className="md:w-[46%] mt-16">
            <h2
              id="retail"
              className="text-gradient text-2xl font-semibold leading-9 text-left"
            >
              Retail
            </h2>
            <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
              Pirai Yuga can help you revolutionize your retail operations with
              its cutting-edge IT solutions. Enhance customer experiences,
              streamline supply chains, and optimize inventory management for
              increased profitability.
            </p>
            <div className="pt-10 md:pt-16">
              <CustomButton buttonName="Contact us" redirectTo="/cloud" />
            </div>
          </div>
          <div
            className="px-[15%] w-full md:w-[45%]
            py-[10%] border-[#f0ecec] rounded-[10%] border-[1px]"
          >
            <Image src={imageSrc5} alt="retail" className="w-full" />
          </div>
        </div>
      </section>
      <div className="pt-10 dp-hide">
        <RecentBlogs contentData={contentData} currentURL={currentURL} />
      </div>
      <Form />
      <Footer />
    </>
  );
}

export default Industries;
