import Header from "@/components/Header";
import Client from "@/components/client";
import Image from "next/image";
import Footer from "@/components/Footer";
import Head from "next/head";
import "react-chatbot-kit/build/main.css";
import { useState } from "react";
import TopBanner from "../public/icons/piraiyuga_homebg.svg";
import track from "../public/icons/Track.svg";
import customer from "../public/icons/Customer.svg";
import partnership from "../public/icons/Partnership.svg";
import Trackrecord from "../public/icons/Trackrecord_1.svg";
import partnershipicon from "../public/icons/Partnership_1.svg";
import customericon from "../public/icons/Customer_1.svg";

import CustomButton from "../components/CustomButton";
import OurIndustries from "@/components/OurIndustries";
import OurServices from "../components/OurServices";
import Sevicepartner from "@/components/Servicepartner";
import Ourglobal from "../components/Runningimage";
import logu from "../img/Loganathan.png";
import ugamoorthy from "../img/Ugamoorthy.png";
import Gokul from "../img/Gokul.png";
import ConSection from "../components/consection";
import contentData from "../components/data/RecentBlogs.json";
import RecentBlogs from "../components/RecentBlogs";
import { useRouter } from "next/router";
import TechStack from "../components/TechStack";

export default function Home() {
  const [showBot, setShowBot] = useState(false);
  const [isimg1Hovered, setimg1IsHovered] = useState(false);
  const [isimg2Hovered, setimg2IsHovered] = useState(false);
  const [isimg3Hovered, setimg3IsHovered] = useState(false);

  const router = useRouter();
  const currentURL = router.asPath.replace(/^\/+|\/+$/g, "");

  const toggleBot = () => {
    setShowBot((prev) => !prev);
  };
  return (
    <>
      <Head>
        <title>
          Pirai Yuga : Leading IT Solutions Provider for Digital Transformation
        </title>
        <meta
          name="description"
          content="Discover Pirai Yuga's comprehensive IT solutions, Cloud Expertise, and Digital Transformation Services. Partner with us to Ignite Innovation, Efficiency, and scalability for your Business."
        />
        <meta
          name="keywords"
          content="IT solutions provider, Digital transformation, Cloud expertise, Software development, DevOps services"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <main>
        <Header />
        {/* ------------------------------------------Banner----------------------------------------------------- */}

        <section>
          <div className="text-center home-bg-image pt-[15%] h-[440px] md:h-[800px] 2xl:h-[1000px]  relative lg:w-full">
            <div className="m-auto w-full lg:w-[80%] relative z-10">
              <h1 className="text-[28px] sm:text-[36px] md:text-[54px] font-bold text-[#FFFFFF] leading-[40px] sm:leading-[30px] md:leading-[81px]">
                Transform Your Business With Our Holistic IT Solutions
              </h1>

              <div className="pt-[20px] flex justify-center z-20">
                <CustomButton buttonName="Get started" redirectTo="/service" />
              </div>
            </div>
            <div className="absolute bottom-0 w-full">
              <Image src={TopBanner} alt="TopBanner" className="w-full" />
            </div>
          </div>
        </section>

        <section className="w-[90%] md:w-[80%] m-auto pt-10">
          {/* <h3 className=" text-gradient text-[32px] font-semibold leading-[38px] text-center">
            Welcome to Pirai Yuga!
          </h3>
          <p className="w-[100%] md:w-[90%] text-center m-auto font-[16px] text-[#856ede]">
            We are a dynamic global digital transformation organization in the
            IT industry. Our goal is to empower businesses with our
            comprehensive end-to-end solutions, advanced engineering
            capabilities, and extensive industry experience. Pirai Yuga empowers
            clients across diverse industries with efficient managed services to
            channel their digital transformation and equip them to be
            future-ready. Our innovative and passionate team is dedicated to
            driving your business forward.
          </p> */}
          <div className="pt-14">
            <div className="hover:shadow-inset-bottom bg-grad content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]">
              <h3 className=" text-[#fdfdfd] text-[32px] pb-6 font-semibold leading-[38px] text-center">
                Welcome to Pirai Yuga!
              </h3>
              <div className="md:flex">
                <p className="w-[80%]  font-[16px] text-[#fdfdfd]">
                  PiraiYuga is a conglomerate between YugaERP and Pirai
                  Infotech. Pirai and Yuga bring in extensive industry
                  experience in IT and Finance services. This collaboration
                  leverages Pirai&apos;s advanced Digital transformation
                  capabilities and YUGA&apos;s ERP Consulting and Implementation
                  solutions in the UAE. Together, We provide user-friendly IT
                  Solutions tailored to improve business operations and foster
                  growth across various industries, including Insurance, Retail,
                  Telecom, and Banking.
                </p>
                <div className="flex items-center flex-row md:flex-row">
                  <Image
                    src={ugamoorthy}
                    alt="ugamoorthy"
                    className="w-[80px] h-[80px]"
                  />
                  <Image
                    src={Gokul}
                    alt="Gokul"
                    className="w-[80px] h-[80px]"
                  />
                  <Image src={logu} alt="logu" className="w-[80px] h-[80px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row justify-between gap-[7px] w-[100%] pt-10 text-center">
            <div
              className="flex-1  hover:shadow-inset-bottom  content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]"
              onMouseEnter={() => setimg1IsHovered(true)}
              onMouseLeave={() => setimg1IsHovered(false)}
            >
              <div className="flex flex-col  items-center">
                <Image
                  src={isimg1Hovered ? Trackrecord : track}
                  alt="self"
                  className="text-[#ABABAF]"
                />
              </div>
              <h5 className=" text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
                Facilitated over 100 digital transformation projects across
                various industries, including retail, banking, engineering,
                telecom, and high technology
              </h5>
            </div>
            <div
              className="flex-1   hover:shadow-inset-bottom  content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]"
              onMouseEnter={() => setimg2IsHovered(true)}
              onMouseLeave={() => setimg2IsHovered(false)}
            >
              <div className="flex  flex-col  items-center">
                <Image
                  src={isimg2Hovered ? customericon : customer}
                  alt="group"
                  className="text-[#ABABAF]"
                />
              </div>
              <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
                Tailoring our approach to your unique challenges, we deliver
                solutions that consistently go above and beyond.
              </h5>
            </div>
            <div
              className="flex-1   hover:shadow-inset-bottom  content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]"
              onMouseEnter={() => setimg3IsHovered(true)}
              onMouseLeave={() => setimg3IsHovered(false)}
            >
              <div className="flex  flex-col  items-center">
                <Image
                  src={isimg3Hovered ? partnershipicon : partnership}
                  alt="lock"
                  className="text-[#ABABAF]"
                />
              </div>
              <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6  font-normal">
                We ensure your business prospers with continuous support and
                maintenance services.
              </h5>
            </div>
          </div>
          <div className="pt-[20px] flex justify-center">
            <CustomButton buttonName="Know about us" redirectTo="/about" />
          </div>
        </section>
        <OurServices />

        {/* --------------------Our service partner---------------------------------- */}

        <Sevicepartner />

        {/* ---------------------------------------------industries----------------------------------------------------- */}
        {/* <section className="w-[80%] m-auto">
          <div className="pt-20">
            <h4 className="text-gradient text-center font-bold  text-[36px] lg:text-[32px]">
              Our Tech Stack for a Smarter Future
            </h4>
          </div>
          <TechStack />
        </section> */}
        <section className="w-[80%] m-auto pt-20">
          <h4 className="text-gradient text-center font-semibold  text-[32px] lg:text-[32px]">
            Our Industries
          </h4>
          <div className="text-center text-[16px] lg:px-10 lg:text-[18px] leading-relaxed  container w-[100%] mx-auto  pb-10 pt-5">
            <p className="text-[16px] font-normal text-[#98959B]">
              Lead Your Industry With Our Tailor-made IT Solutions
            </p>
            <p className="text-[16px] font-normal text-[#283A6A] pt-5">
              We provide more than just innovative solutions; we customize our
              offerings with industry-specific insights. We open up exciting
              possibilities for your business, enabling you to exceed industry
              expectations.
            </p>
          </div>
          <OurIndustries />
        </section>
        <section className="w-[80%] m-auto">
          <div className="pt-20">
            <h4 className="text-gradient text-center font-bold  text-[36px] lg:text-[32px]">
              Our Global Client
            </h4>
          </div>
          <Ourglobal />
        </section>
        <ConSection />
        <Client />

        {/* <Form /> */}
        <div className="pt-10 dp-hide">
          <RecentBlogs contentData={contentData} currentURL={currentURL} />
        </div>
        <Footer />
      </main>
    </>
  );
}
