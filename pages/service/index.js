import Header from "@/components/Header";
import React from "react";
import Image from "next/image";
import Pave from "@/components/pave";
import Card from "@/components/card";
import Footer from "@/components/Footer";
import Head from "next/head";
import { useState } from "react";
import self from "../../public/icons/self-growth.svg";
import group from "../../public/icons/group-icon.svg";
import lock from "../../public/icons/lock.svg";
import groupban from "../../public/icons/group-ban.svg";
import vector from "../../public/icons/Vector-icon.svg";
import vector1 from "../../public/icons/Vector-icon1.svg";
import vector2 from "../../public/icons/Vector-icon.svg";
import CustomButton from "../../components/CustomButton";
import slefgrowth from "../../public/icons/self-growth_1.svg";
import lockicon from "../../public/icons/lock_1.svg";
import Vectoricon from "../../public/icons/Vector_1.svg";
import contentData from "../../components/data/RecentBlogs.json";
import RecentBlogs from "../../components/RecentBlogs";
import { useRouter } from "next/router";
import Ourservicespage from "../../components/OurServicespage";

export default function Service() {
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
        <title>Innovate, Accelerate, Transform | Pirai Infotech</title>
        <meta
          name="description"
          content="Explore our comprehensive Application Services, Cloud Enablement, DevOps Services, and Quality Engineering."
        />
        <meta
          name="keywords"
          content="Application Service, Cloud Enablement, DevOps Services, Quality Engineering"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/service/" />
      </Head>
      <div className="body-font font-poppins scroll-smooth">
        <Header />

        <section className="relative mx-auto h-[500px] w-[100%] lg:w-[80%] mt-[10%] ">
          <div className="absolute inset-0 overflow-hidden rounded-[30px]">
            <video
              className="w-full h-full object-cover m-auto"
              autoPlay
              muted
              loop
            >
              <source src="/images/service_page_top_vid.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="relative z-10 text-center top-[25%]">
            <h1 className="text-gradient text-[28px] md:text-[42px] font-semibold leading-[38px]">
              Transform Your <br></br> Industry with Cloud Solutions
            </h1>
            <p className="font-normal text-[#283A6A] text-lg mt-3 md:mt-5 sm:text-center lg:w-[50%] m-auto">
              At Pirai Yuga, we tailor IT solutions to meet the unique
              challenges of each industry.
            </p>
            <div className="pt-[20px] flex justify-center">
              <CustomButton buttonName="Contact Us" redirectTo="/contact-us" />
            </div>
          </div>
        </section>

        <section className=" w-[90%] md:w-[80%] m-auto pt-20">
          <div className="bg-grad rounded-[50px] px-[3%] py-[3%] text-center">
            <h2 className="font-semibold text-[32px] pt-5 leading-[48px] text-[#FFFFFF]">
              Reinvent Business-IT Alignment With Pirai Yuga
            </h2>
            <p className="text-[#EFF0F4] text-[18px] p-5 font-normal">
              To truly experience the benefits of business automation, you need
              to integrate all parts of your business with user-friendly
              software using a secure IT infrastructure. That&apos;s where we
              come in.
              <br />
              Pirai Infotech&apos;s advanced IT solutions have been helping to
              shape the IT infrastructures of businesses globally for more than
              6 years. Our services are built to advance technological agility,
              help you increase cross-departmental efficiency, and enable you to
              deliver an improved level of service to your end consumers.
              <br />
              Our team&apos;s nab on the current market tech trends means that
              the technology we deploy helps bring businesses to the future —
              reducing server loads, optimizing operational costs, and
              eliminating business decisions made due to poor data analysis.
            </p>
          </div>
        </section>

        <section className="m-auto w-[90%] md:w-[80%] mt-20 text-center">
          <h3 className=" text-gradient text-[24px] md:text-[32px] font-semibold leading-[48px] text-center">
            Experience unparalleled <br />
            benefits like
          </h3>

          <div className="flex flex-col md:flex-row justify-between  gap-5 w-[90%] m-auto mt-10">
            <div
              className=" hover:shadow-inset-bottom  w-[100%] md:w-[30%] flex-1 content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]"
              onMouseEnter={() => setimg1IsHovered(true)}
              onMouseLeave={() => setimg1IsHovered(false)}
            >
              <div className="flex flex-col  items-center">
                <Image
                  src={isimg1Hovered ? slefgrowth : self}
                  alt="self"
                  className="text-[#ABABAF]"
                />
              </div>
              <h5 className=" text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
                Bold, top-down leadership
              </h5>
            </div>
            <div
              className="w-[100%] md:w-[30%] flex-1 p-[42px] rounded-[12px] hover:shadow-inset-bottom  content-center border-[0.5px] border-[#283A6A1F]"
              onMouseEnter={() => setimg2IsHovered(true)}
              onMouseLeave={() => setimg2IsHovered(false)}
            >
              <div className="flex  flex-col  items-center">
                <Image
                  src={isimg2Hovered ? Vectoricon : group}
                  alt="group"
                  className="text-[#ABABAF]"
                />
              </div>

              <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
                Customer-centric innovation
              </h5>
            </div>
            <div
              className="w-[100%] md:w-[30%] flex-1 p-[42px]  hover:shadow-inset-bottom rounded-[12px] content-center border-[0.5px] border-[#283A6A1F]"
              onMouseEnter={() => setimg3IsHovered(true)}
              onMouseLeave={() => setimg3IsHovered(false)}
            >
              <div className="flex  flex-col  items-center">
                <Image
                  src={isimg3Hovered ? lockicon : lock}
                  alt="lock"
                  className="text-[#ABABAF]"
                />
              </div>
              <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6  font-normal">
                Maximization of operational efficiency
              </h5>
            </div>
          </div>
        </section>

        {/* <section className="mt-20 w-[80%] m-auto">
          <div className="">
            <h2 className=" text-gradient text-center text-[32px] lg:text-3xl font-semibold leading-[32px]">
              Our Services
            </h2>
            <p className="lg:text-lg md:font-normal mt-4 text-[#283A6A] text-center leading-[27px]">
              We offer everything from cutting-edge software development and
              secure cloud solutions to robust cybersecurity and insightful data
              analytics.
            </p>
          </div>
        </section> */}

        {/* ----------------application-------------------- */}

        {/* <section className="w-[80%] m-auto">
          <div className="flex flex-col md:flex-row justify-around pt-20">
            <div className="w-[100%] md:w-[48%] mt-16">
              <h2
                id="application"
                className="text-gradient text-2xl font-semibold leading-9 text-left"
              >
                Application services
              </h2>
              <p className="md:text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
                We design and develop bespoke software solutions meticulously
                crafted to fuel your growth, enhance customer experiences, and
                streamline operational efficiency. By harnessing the latest
                advancements in agile technologies and leveraging our extensive
                industry expertise, we deliver innovative IT solutions that not
                only meet but exceed your business objectives. Our approach
                ensures that each solution is tailored to address your unique
                challenges and opportunities, driving substantial and measurable
                improvements across every facet of your organization. Through
                our commitment to excellence, we enable you to achieve tangible
                results and gain a competitive edge in your industry.
              </p>
              <div className="pt-10 pb-10 md:pb-0">
                <CustomButton
                  buttonName="Enhance User Experience"
                  redirectTo="/application/"
                />
              </div>
            </div>
            <div
              className=" w-full md:w-[50%] m-auto py-20
             border-[#f0ecec] rounded-[10%] border-[1px]"
            >
              <Image
                src={groupban}
                alt="groupban"
                className="w-[40%] md:w-[40%] m-auto"
              />
            </div>
          </div>
        </section> */}
        {/* ----------------------------cloud Enablement------------------ */}

        {/* <section className="w-[80%] m-auto">
          <div className="flex flex-col md:flex-row justify-around pt-20">
            <div
              className=" w-full md:w-[50%] py-20
             border-[#f0ecec] rounded-[10%] border-[1px]"
            >
              <Image
                src={vector}
                alt="vector"
                className="w-[40%] md:w-[40%] m-auto"
              />
            </div>
            <div className="md:w-[46%] mt-16">
              <h2
                id="cloud"
                className="text-gradient text-2xl font-semibold leading-9 text-left"
              >
                Cloud Enablement
              </h2>
              <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
                We collaborate with top cloud vendors to unlock the full
                potential of cloud computing for your business. Our services
                begin with crafting a customized cloud strategy and designing an
                optimal architecture tailored to your needs. We manage a smooth
                migration process, ensuring minimal disruption and maximum
                efficiency. Post-migration, we focus on performance optimization
                to enhance operational effectiveness. We guide you through
                adopting secure and scalable cloud solutions across public,
                private, and hybrid environments. Our end-to-end support ensures
                that your cloud infrastructure is robust, secure, and adaptable
                to your evolving business requirements.
              </p>
              <div className="pt-10">
                <CustomButton
                  buttonName="Tap Cloud Potential"
                  redirectTo="/cloud"
                />
              </div>
            </div>
          </div>
        </section> */}

        {/* --------------services----------------------- */}
        <Ourservicespage />
        {/* <section className="w-[80%] m-auto">
          <div className="flex flex-col md:flex-row justify-around pt-20">
            <div className="md:w-[46%] mt-16">
              <h2
                id="devops"
                className="text-gradient text-2xl font-semibold leading-9 text-left"
              >
                DevOps Services
              </h2>
              <p className="md:text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
                Streamline your workflows, automate your infrastructure, and
                deploy code with ease and precision. Our solutions are designed
                to eliminate hassle, maximize efficiency, and accelerate your
                time-to-market. By optimizing your software development and
                deployment processes, we help you achieve faster delivery and
                higher quality results. Leverage our expertise to ensure that
                every stage of your development lifecycle is smooth, efficient,
                and well-integrated, driving your business forward with agility
                and speed.
              </p>
              <div className="pt-10 pb-10 md:pb-0">
                <CustomButton
                  buttonName="Improve Business Efficiency"
                  redirectTo="/devops"
                />
              </div>
            </div>
            <div
              className=" w-full md:w-[50%] py-20
             border-[#f0ecec] rounded-[10%] border-[1px]"
            >
              <Image
                src={vector1}
                alt="vector1"
                className="w-[40%] md:w-[40%] m-auto"
              />
            </div>
          </div>
        </section> */}

        {/* --------------------quality engineering-------------------- */}

        {/* <section className="w-[80%] m-auto">
          <div className="flex  flex-col md:flex-row justify-around pt-20">
            <div
              className="w-full md:w-[45%] py-20
             border-[#f0ecec] rounded-[10%] border-[1px]"
            >
              <Image
                src={vector2}
                alt="vector2"
                className="w-[40%] md:w-[40%] m-auto"
              />
            </div>
            <div className="md:w-[46%] mt-16">
              <h2 id="quality" className="text-gradient text-2xl font-semibold leading-9 text-left">
                Quality Engineering
              </h2>
              <p className="text-base font-light mt-5 text-[#283A6A] leading-6 text-left">
                Our teams utilize extensive testing methodologies and quality
                assurance processes throughout the development lifecycle. We
                implement a range of testing techniques—including functional,
                performance, security, and usability testing—to ensure your
                applications meet the highest standards of performance,
                reliability, and user satisfaction. By integrating these
                rigorous practices at every stage, we identify and resolve
                issues early, delivering robust and user-friendly solutions. Our
                commitment to quality guarantees that your applications are
                secure, efficient, and aligned with your business goals.
              </p>
              <div className="pt-10">
                <CustomButton
                  buttonName="Elevate Software Quality"
                  redirectTo="/qualityengineering"
                />
              </div>
            </div>
          </div>
        </section> */}

        <Pave title="Remap Your Success With Pirai Yuga" />
        <Card />
        {/* <Client /> */}
        {/* <Form /> */}
        <div className="pt-10 dp-hide">
          <RecentBlogs contentData={contentData} currentURL={currentURL} />
        </div>
        <Footer />
      </div>
    </>
  );
}
