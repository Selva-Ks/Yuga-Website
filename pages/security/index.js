import Image from "next/image";
import React from "react";

import Header from "@/components/Header";
import Form from "@/components/Form";
import Footer from "@/components/Footer";
import Head from "next/head";

import security from "../../img/security.png";

export default function Devops() {
  return (
    <>
      <Head>
        <title>
          AIML-Solution | PiraiYuga : Digitally Transform Your Business
        </title>
        <meta
          name="description"
          content="AI-Powered MRP surpasses traditional systems by using machine learning algorithms to analyze extensive data, offering enhanced insights and more accurate forecasting capabilities."
        />
        <meta
          name="keywords"
          content="AI, MRP, AI Powered, Material Resource Planning, Pirai AI, MLOps"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/aimlsolution/" />
      </Head>
      <Header />
      <div className="hidden lg:block relative before:content-[''] before:block before:absolute before:bg-contain xl:before:w-[320px] lg:before:w-[320px] lg:before:h-[450px] xl:before:h-[500px] 2xl:before:h-[540px] before:bg-quality_page_bg_image before:bg-no-repeat lg:before:top-[-40px]  2xl:top-[-30px] before:-z-50"></div>
      <section className="mt-[35px] lg:mt-[150px] xl:mt-[180px] lg:flex lg:justify-between lg:items-center">
        <div className=" mx-auto lg:w-[80%] w-[100%]">
          <div className="w-full lg:w-[40%] xl:w-[47%] mt-[47px] text-center lg:text-left">
            <h1 className=" text-gradient md:text-[30px] text-[22px] leading-[40px] mx-10 sm:mx-[115px] md:mx-[150px] lg:mx-0 xl:text-4xl sm:leading-[50px] font-bold lg:leading-[45px] 2xl:text-6xl xl:leading-[60px] 2xl:leading-[70px]">
              Ensure Total Confidence with Our Comprehensive Security and
              Compliance Solutions
            </h1>
            <p className="font-normal  text-[#283A6A] text-[20px] mt-4 leading-[30px] lg:text-[18px]">
              Protect your business from cyberattacks and operational
              disruptions with our all-encompassing Security Solutions.
            </p>
          </div>
        </div>
        <div className="mt-10 lg:w-[50%] lg:absolute lg:right-0 flex justify-center lg:justify-end w-[90%] m-auto">
          <Image
            src={security}
            alt="security"
            className="lg:w-[100%] lg:h-[360px] md:w-[370px]   w-[500px] lg:mt-[50px] 
             xl:h-[460px] rounded-[30px] md:rounded-none mx-auto object-cover"
          />
        </div>
      </section>

      <section className="mt-[60px] lg:mt-[260px]">
        <div className=" m-auto  w-[80%]">
          <div className=" bg-grad rounded-[50px] px-[3%] py-[3%] text-center">
            <h2 className="font-semibold md:text-[32px] text-[24px] pt-5 leading-[35px] text-[#FFFFFF]">
              Customized Security Solutions Powered by the Most Advanced
              Technology
            </h2>
            <div className="text-textprimarywhite text-center w-[100%] lg:text-left px-7  lg:p-0 lg:my-6 text-[12px] 2xl:text-[20px] md:text-[20px] lg:w-[100%] font-normal 2xl:w-[55%]">
              <p className="mt-[10px] lg:mt-0 text-[#EFF0F4] text-[18px]  font-normal">
                Our certified IT specialists are adept at identifying and
                mitigating cyber threats that could jeopardize customer trust,
                reveal sensitive trade secrets, and lead to legal complications.
                We are committed to staying ahead of emerging threats by
                continuously upskilling our team, ensuring your business
                benefits from proactive monitoring and rapid incident response.
              </p>
              <p className="pt-3 text-[#EFF0F4] text-[18px]  font-normal">
                With data and privacy regulations becoming increasingly
                stringent worldwide, our in-depth understanding of compliance
                requirements allows us to guide you through complex legal
                landscapes. We help you implement robust security measures
                tailored to your specific needs, ensuring that you not only meet
                but exceed industry standards. Our dedication to safeguarding
                your business means you can operate with confidence, knowing
                that your security and compliance are in expert hands.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 m-auto w-[80%]">
        <div className="pb-5   w-[100%]   transition-all duration-700">
          <div className="w-[100%] ">
            <div className="flex lg:block">
              <h5 className="text-lg md:text-2xl font-semibold ml-3 sm:m-0 lg:ml-6 lg:mt-6 mt-12 sm:mt-20 text-textDarkBlue">
                The Yuga Advantage - Seamless, Hands-Free Security Solutions
              </h5>
            </div>
            <hr className="h-[6px] lg:my-3 my-6 bg-bgPrimaryRed ml-6 rounded-xl border-0 lg:w-[65%] w-[85%]" />
            <ul className="pl-6 w-full">
              <li>
                <span className="text-xl font-medium text-textBlack">
                  Industry Expertise: {""}
                </span>
                Our team’s deep understanding of various sectors allows us to
                develop security strategies that are perfectly aligned with your
                business requirements.
              </li>
            </ul>
            <div className="pl-10 pt-3">
              <ul>
                <li>
                  <span className="text-xl font-medium text-textBlack">
                    Rapid Response: {""}
                  </span>
                  We swiftly address new threats and adjust to regulatory
                  changes, ensuring that your business stays secure and
                  compliant.
                </li>
                <li className="pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Tailored Solutions: {""}
                  </span>
                  We focus on your specific needs to provide customized security
                  solutions that work best for your unique situation.
                </li>
                <li className="pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Proactive Oversight: {""}
                  </span>
                  Our vigilant monitoring system detects and addresses threats
                  in real-time, minimizing potential impact and ensuring
                  continuous operational efficiency.
                </li>
                <li className="pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Clear Reporting: {""}
                  </span>
                  Receive straightforward, detailed reports on your security
                  status and incidents, enhancing transparency and reinforcing
                  your confidence in our solutions.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className=" mt-10 pb-5 bg-textprimarywhite rounded-[36px] w-[100%]   transition-all duration-700">
          <div className="w-[100%] ">
            <div className="flex lg:block">
              <h5 className="text-lg md:text-2xl font-semibold ml-3 sm:m-0 lg:ml-6 lg:mt-6 mt-12 sm:mt-20 text-textDarkBlue">
                Elevating Security Across All Industries
              </h5>
            </div>
            <hr className="h-[6px] lg:my-3 my-6 bg-bgPrimaryRed ml-6 rounded-xl border-0 lg:w-[65%] w-[85%]" />
            <div className="pl-10 pt-3">
              <h4 className="font-semibold text-[24px] text-textBlack ">
                Technology Startups
              </h4>
              <ul>
                <li className="pl-5 pt-2">
                  <span className="text-xl font-medium text-textBlack">
                    Fortify Data Security: {""}
                  </span>
                  Safeguard your intellectual property and customer data with
                  advanced security measures.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Navigate Compliance: {""}
                  </span>
                  Seamlessly adhere to industry regulations as you innovate and
                  expand.
                </li>
              </ul>
            </div>
            <div className="pl-10 pt-3">
              <h4 className="font-semibold text-[24px] text-textBlack ">
                Healthcare Providers
              </h4>
              <ul>
                <li className="pl-5 pt-2">
                  <span className="text-xl font-medium text-textBlack">
                    Safeguard Patient Information: {""}
                  </span>
                  Protect sensitive health data with cutting-edge security
                  solutions.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Achieve Compliance: {""}
                  </span>
                  Meet rigorous healthcare regulations with confidence.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Enhance Operational Integrity: {""}
                  </span>
                  Improve system reliability to deliver superior patient care.
                </li>
              </ul>
            </div>
            <div className="pl-10 pt-3">
              <h4 className="font-semibold text-[24px] text-textBlack ">
                E-Commerce Platforms
              </h4>
              <ul>
                <li className="pl-5 pt-2">
                  <span className="text-xl font-medium text-textBlack">
                    Protect Customer Data: {""}
                  </span>
                  Ensure the security of customer information with robust
                  measures.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Secure Transactions: {""}
                  </span>
                  Safeguard online transactions to enhance customer trust.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Maintain Compliance: {""}
                  </span>
                  Adhere to industry standards to bolster sales and credibility.
                </li>
              </ul>
            </div>
            <div className="pl-10 pt-3">
              <h4 className="font-semibold text-[24px] text-textBlack ">
                Financial Services
              </h4>
              <ul>
                <li className="pl-5 pt-2">
                  <span className="text-xl font-medium text-textBlack">
                    Elevate Data Protection: {""}
                  </span>
                  Secure financial data to maintain and build customer trust.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Ensure Regulatory Compliance: {""}
                  </span>
                  Meet financial industry regulations to avoid repercussions.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Strengthen Security Posture: {""}
                  </span>
                  Adhere to industry standards to bolster sales and credibility.
                </li>
              </ul>
            </div>
            <div className="pl-10 pt-3">
              <h4 className="font-semibold text-[24px] text-textBlack ">
                Education Technology Firms
              </h4>
              <ul>
                <li className="pl-5 pt-2">
                  <span className="text-xl font-medium text-textBlack">
                    Protect Academic Data: {""}
                  </span>
                  Secure student and educational information with sophisticated
                  technology.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Ensure Privacy Adherence: {""}
                  </span>
                  Comply with privacy regulations to protect sensitive data.
                </li>
                <li className="pl-5 pt-3">
                  <span className="text-xl font-medium text-textBlack">
                    Support Reliable E-Learning: {""}
                  </span>
                  Provide secure and dependable online learning environments.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Form />
      <Footer />
    </>
  );
}
