import Image from "next/image";
import java from "../../public/service-application/java.svg";
import oracle from "../../public/service-application/oracle.svg";
import flutter from "../../public/service-application/flutter.svg";
import figma from "../../public/service-application/figma.svg";
import mongodb from "../../public/service-application/mongodb.svg";
import xcode from "../../public/service-application/xcode.svg";
import vscode from "../../public/service-application/vscode.svg";
import postgresql from "../../public/service-application/postgresql.svg";
import restapi from "../../public/service-application/restapi.svg";

import angularjs from "../../public/service-application/angularjs.svg";
import nextjs from "../../public/service-application/nextjs.svg";
import mysql from "../../public/service-application/mysql.svg";
import maven from "../../public/service-application/maven.svg";

import azure from "../../public/service-application/azure.svg";
import jenkins from "../../public/service-application/jenkins.svg";
import eclipse from "../../public/service-application/eclipse.svg";
import react from "../../public/service-application/react.svg";

import git from "../../public/service-application/git.svg";
import fastapi from "../../public/service-application/fastapi.svg";
import springboot from "../../public/service-application/springboot.svg";
import ij from "../../public/service-application/ij.svg";

import experienceapplication from "../../public/service-application/experience-application.svg";
import rangeapplication from "../../public/service-application/range-application.svg";
import supportapplication from "../../public/service-application/support-application.svg";

import gitlab from "../../public/logos/gitlab.svg";
import python from "../../public/service-application/python.svg";
import spring from "../../public/service-application/spring.svg";
import smenu from "../../public/logos/smenu.svg";
import dockket from "../../public/logos/dockket.svg";

import Application from "../../components/Application";

import React from "react";

import Header from "@/components/Header";

import Footer from "@/components/Footer";
import Head from "next/head";

import appmod from "../../img/app_modernization/App_mod.png";
import digital from "../../img/app_modernization/digital_service.png";
export default function Devops() {
  const boxStyles = {
    container: "container m-auto hidden",
    boxContainer: "flex overflow-x-scroll no-scrollbar p-2",
    box: "flex-none w-[550px] mr-8 py-2 rounded-[20px] delay-500 snap-align-start bg-white shadow-[1px_3px_8px_3px_rgba(0,0,0,0.10)]",
  };

  const boxes = [
    {
      category: "application",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={smenu} alt="smenu" className="my-[20px] w- ml-3" />
          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">
              sMenu | Zero contact food <br /> ordering system
            </h1>
            <h4 className="font-medium text-base mt-2">
              Hybrid Mobile Application
            </h4>
            <p className="font-normal text-xs mt-2 ">
              Developed a hybrid food ordering mobile as well as web application
              named sMenu using technology stack tools with infrastructure
              platform Digital Ocean and AWS.
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "application",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={dockket} alt="dockket" className="my-[20px] ml-3" />
          <div className="mt-3 mx-6">
            <h1 className="text-xl font-semibold">
              DocKKet | Mobile Application to digitalize documents
            </h1>
            <h4 className="font-medium text-base mt-2">
              Enterprise Mobile Application
            </h4>
            <p className="font-normal text-xs mt-2">
              Developed an innovative hybrid business mobile application Dockket
              using cutting edge technology based on cloud architecture to
              manage huge amount of documents and digitalize sales and purchase
              documents.
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <Head>
        <title>
          Application Development | Pirai Infotech: Transform Your Business
          Digitally
        </title>
        <meta
          name="description"
          content="Empower your business with Pirai Infotech's tailored application services. From development to security, our experts ensure seamless integration, modernization, and management, empowering your business in the digital era."
        />
        <meta
          name="keywords"
          content="Application Services, Application Development, Application Modernization, Application Integration, Application Security Services, Application Management"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/application/" />
      </Head>
      <Header />
      <div className="hidden lg:block lg:relative bg-contain lg:before:content-[''] lg:before:block lg:before:absolute before:bg-contain xl:before:w-[320px] lg:before:w-[320px] lg:before:h-[450px] xl:before:h-[500px] 2xl:before:h-[600px] before:bg-no-repeat lg:before:bg-software_page_bg_image lg:before:top-[-30px] 2xl:before:top-[-2px] lg:before:-z-50"></div>
      <section className="mt-[25px] lg:mt-[120px] lg:flex lg:justify-between lg:items-center">
        <div className=" m-auto w-[80%]">
          <div className="w-full text-center lg:text-left lg:w-[40%] xl:w-[40%] 2xl:w-[43%] ">
            <h1 className=" text-gradient text-4xl leading-[50px] md:text-5xl font-bold md:leading-[60px] lg:mt-[50px] xl:mt-[70px] lg:text-4xl 2xl:text-6xl xl:text-5xl lg:leading-[50px] xl:leading-[60px] 2xl:leading-[75px]">
              Seamlessly Propel Your Business&apos;s Digital Transformation
            </h1>
            <h3 className=" font-normal  text-[#283A6A] text-[20px] mt-4 leading-[30px] lg:text-[18px]">
              Achieve a Competitive Advantage with Our Advanced Application
              Services
            </h3>
          </div>
        </div>
        <div className="mt-10  lg:absolute lg:right-0 lg:w-[50%] flex justify-center lg:justify-end m-auto w-[80%]">
          <Image
            src={appmod}
            alt="appmod"
            className="lg:w-[100%] lg:h-[360px] md:w-[370px] object-cover w-[500px] lg:mt-[50px] 
             xl:h-[460px] rounded-[30px] md:rounded-none mx-auto"
          />
        </div>
      </section>

      <section className="mt-[60px] lg:mt-[120px]">
        <div className=" m-auto w-[80%]">
          <div className=" bg-grad rounded-[50px] px-[3%] py-[3%] ">
            <h2 className="font-semibold text-[32px] text-center pt-5 leading-[48px] text-[#FFFFFF]">
              Excel in the Digital Age with Our Customized Application Services
            </h2>
            <div className="flex flex-col md:flex-row p-3">
              <div className="text-textWhite">
                <p>
                  We are dedicated to delivering user-focused, robust, and
                  innovative solutions designed to meet your specific needs. Our
                  team ensures exceptional user experiences as your business
                  grows and your user base expands. With a sharp emphasis on
                  application security, we safeguard your digital assets against
                  vulnerabilities and threats.
                </p>
                <p className="mt-5">
                  Our support extends beyond development, offering ongoing
                  maintenance, regular updates, and performance optimization to
                  keep your applications reliable and current. Choose us for
                  your application services and secure long-term success and
                  resilience in the digital landscape.
                </p>
              </div>
              <div className="md:pl-10 pt-5">
                <Image
                  src={digital}
                  alt="digital"
                  className="w-full md:w-[100%]  object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------pirai Yuga you gain------------------ */}
      <section className="m-auto w-[80%] mt-20 text-center">
        <h3 className=" text-gradient text-[24px] md:text-[32px] font-semibold leading-[48px] text-center">
          With Pirai Yuga, you gain
        </h3>
        <div className="flex flex-col md:flex-row justify-between  gap-5 w-[90%] m-auto mt-10">
          <div className=" hover:shadow-inset-bottom  w-[100%] md:w-[30%] flex-1 content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]">
            <div className="flex flex-col  items-center">
              <Image
                src={experienceapplication}
                alt="experienceapplication"
                className="filter brightness-50"
              />
            </div>
            <h5 className=" text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Experience and expertise
            </h5>
          </div>
          <div className="w-[100%] md:w-[30%] flex-1 p-[42px] rounded-[12px] hover:shadow-inset-bottom  content-center border-[0.5px] border-[#283A6A1F]">
            <div className="flex  flex-col  items-center">
              <Image
                src={rangeapplication}
                alt="rangeapplication"
                className="filter brightness-50"
              />
            </div>

            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Comprehensive range of customized services
            </h5>
          </div>
          <div className="w-[100%] md:w-[30%] flex-1 p-[42px]  hover:shadow-inset-bottom rounded-[12px] content-center border-[0.5px] border-[#283A6A1F]">
            <div className="flex  flex-col  items-center">
              <Image
                src={supportapplication}
                alt="supportapplication"
                className="filter opacity-55"
              />
            </div>
            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6  font-normal">
              Continuous support
            </h5>
          </div>
        </div>
      </section>

      {/* ---------------------appliction serivice------------------- */}
      <Application />

      <div>
        <div className="container m-auto mb-10 lg:mb-20 hidden">
          <h2 className="text-2xl lg:text-[42px] font-semibold text-textDarkBlue mt-11 lg:mt-[90px] text-center">
            Our Projects
          </h2>
        </div>

        <div className={boxStyles.container}>
          <div className={boxStyles.boxContainer}>
            {boxes.map((box, index) => (
              <div key={index} className={boxStyles.box}>
                {box.content}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className=" mt-[46px] lg:mt-[100px] ">
        <div className=" m-auto w-[80%]">
          <h1 className=" text-gradient text-2xl pb-10 lg:text-[42px] font-bold text-center ">
            Our Tech Stack
          </h1>
          <div className=" w-[100%] items-center">
            <div className="flex justify-evenly items-center sm:py-[20px] py-[15px]">
              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={java} alt="java" className="" />
              </div>
              <div className=" sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={oracle} alt="oracle" className="" />
              </div>
              <div className="sm:w-[15%] w-[17%] sm:px-6  px-[2px] ">
                <Image src={flutter} alt="flutter" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={figma} alt="figma" className="" />
              </div>
            </div>
            <div className="flex justify-evenly items-center sm:py-[20px] py-[15px]">
              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={vscode} alt="vscode" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={postgresql} alt="postgresql" className="" />
              </div>

              <div className="sm:w-[12%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={react} alt="spring" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={restapi} alt="restapi" className="" />
              </div>
            </div>
            <div className="flex justify-evenly items-center m:py-[30px] py-[15px] ">
              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={angularjs} alt="restapi" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={nextjs} alt="gitlab" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={mysql} alt="python" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={maven} alt="spring" className="" />
              </div>
            </div>
            <div className="flex justify-evenly items-center m:py-[30px] py-[15px]">
              <div className="m:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={eclipse} alt="python" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={git} alt="restapi" className="" />
              </div>

              <div className="m:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={fastapi} alt="gitlab" className="" />
              </div>

              <div className="m:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={python} alt="python" className="" />
              </div>
            </div>
            <div className="flex justify-evenly items-center m:py-[30px] py-[15px]">
              <div className=" sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={mongodb} alt="mongodb" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={xcode} alt="xcode" className="" />
              </div>
              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={gitlab} alt="gitlab" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={spring} alt="spring" className="" />
              </div>
            </div>
            <div className="flex justify-evenly items-center m:py-[30px] py-[15px]">
              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={azure} alt="restapi" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px] ">
                <Image src={jenkins} alt="gitlab" className="" />
              </div>
              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={springboot} alt="spring" className="" />
              </div>

              <div className="sm:w-[15%] w-[17%] sm:px-6 px-[2px]">
                <Image src={ij} alt="python" className="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
