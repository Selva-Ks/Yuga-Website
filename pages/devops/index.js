import Header from "@/components/Header";
import Form from "@/components/Form";
import Client from "@/components/client";
import Footer from "@/components/Footer";
import bussinessaction from "../../public/logos/bussiness-action.svg";
import devopsteam from "../../public/logos/devops-team.svg";
import devopsdeliver from "../../public/logos/devops-deliver.svg";
import devopsbussiness from "../../public/logos/devops-bussiness.svg";
import devopsassessment from "../../public/logos/devops-assessment.svg";
import devopsdeployment from "../../public/logos/devops-deployment.svg";
import devopsinfrastructure from "../../public/logos/devops-infrastructure.svg";
import devops_banner from "../../public/logos/Devops-banner.jpg";
import devopsconsulting from "../../public/logos/devops-consulting.svg";
import devopsautomation from "../../public/logos/devops-automation.svg";
import devopsmonitoring from "../../public/logos/devops-monitoring.svg";
import devopsmaintenance from "../../public/logos/devops-maintenance.svg";
import devopsconfiguration from "../../public/logos/devops-configuration.svg";
import splunk from "../../public/logos/splunk.svg";
import kubernetes from "../../public/logos/kubernetes.svg";
import junit from "../../public/logos/junit.svg";
import jira from "../../public/logos/jira.svg";
import nagios from "../../public/logos/nagios.svg";
import ansible from "../../public/logos/ansible.svg";
import maven from "../../public/logos/maven.svg";
import jenkins from "../../public/logos/jenkins.svg";
import redhat from "../../public/logos/redhat.svg";
import openstack from "../../public/logos/openstack.svg";
import docker from "../../public/logos/docker.svg";
import gitlab from "../../public/logos/gitlab.svg";
import Image from "next/image";
import React from "react";
import Head from "next/head";

import devopssol from "../../img/devops_solution/devops_solu.png";
import businessdev from "../../img/devops_solution/business_dev.png";
import Devopsservice from "@/components/Devopsservice";
export default function Devops() {
  return (
    <>
      <Head>
        <title>
          Drive Cloud Transformation and Automation with Expert DevOps Solutions
          | Pirai Infotech
        </title>
        <meta
          name="description"
          content="Maximize the Potential of Cloud Computing and Streamline Your Operations with Pirai’s cutting-edge DevOps solutions."
        />
        <meta
          name="keywords"
          content="DevOps Consulting Services, DevOps Solutions, DevOps Automation, Maintenance and Support, Continuous Deployment"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/devops/" />
      </Head>
      <Header />
      <div className="hidden lg:block relative before:content-[''] before:block before:absolute before:bg-contain xl:before:w-[320px] lg:before:w-[320px] lg:before:h-[450px] xl:before:h-[500px] 2xl:before:h-[540px] before:bg-Devops_top_bg_image before:bg-no-repeat lg:before:top-[-40px]  2xl:top-[-30px] before:-z-50"></div>
      <section className="mt-[35px] lg:mt-[150px] 2xl:mt-[180px] lg:flex lg:justify-between lg:items-center">
        <div className="container mx-auto lg:w-[80%] w-[100%]">
          <div className="">
            <div className="w-full lg:w-[40%] xl:w-[50%] mt-[47px] text-center lg:text-left">
              <h1 className=" text-gradient text-[36px] leading-[50px] mx-10 sm:mx-[115px] md:mx-[150px] lg:mx-0 xl:text-5xl sm:leading-[50px] font-bold lg:leading-[45px] 2xl:text-6xl xl:leading-[60px] 2xl:leading-[70px]">
                Advanced DevOps Solutions
              </h1>
              <h3 className=" mx-6 lg:mx-0 font-normal text-[#283A6A] lg:text-[20px] 2xl:text-[20px] text-xl mt-3 xl:mt-5">
                From Code to Cloud — <br />
                Effortless Continuous Delivery and Deployment
              </h3>
            </div>
          </div>
        </div>
        <div className="mt-40 lg:w-[50%] lg:absolute lg:right-0 flex justify-center lg:justify-end w-[90%] m-auto">
          <Image
            src={devopssol}
            alt="servicedevops"
            className="lg:w-[100%] lg:h-[360px] md:w-[370px]   w-[500px] lg:mt-[50px] 
             xl:h-[460px] rounded-[30px] md:rounded-none mx-auto object-cover"
          />
        </div>
      </section>

      <section className="mt-[60px] lg:mt-[240px]">
        <div className=" m-auto  w-[80%]">
          <div className=" bg-grad rounded-[50px] px-[3%] py-[3%] text-center">
            <h2 className="font-semibold text-[32px] pt-5 leading-[48px] text-[#FFFFFF]">
              Seamlessly Align Business Operations with IT for Superior
              Efficiency
            </h2>
            <div className="lg:flex lg:items-center">
              <div className="text-textprimarywhite text-center lg:text-left px-7  lg:p-0 lg:my-6 text-[12px] 2xl:text-[20px] md:text-[20px] lg:w-[60%] font-normal 2xl:w-[55%]">
                <p className="mt-[10px] lg:mt-0 text-[#EFF0F4] text-[18px]  font-normal">
                  Achieve seamless IT-business alignment with our expertise,
                  driving your team towards shared goals like faster
                  time-to-market for new services and digital products.
                </p>
                <p className="pt-3 text-[#EFF0F4] text-[18px]  font-normal">
                  Experience the efficiency of continuous code delivery with our
                  advanced DevOps services. Our future-ready team handles
                  end-to-end development and deployment strategies across the
                  cloud, helping you maximize productivity and reduce costs.
                </p>
                <p className="pt-3 text-[#EFF0F4] text-[18px]  font-normal">
                  We aim to automate every repetitive task in your business,
                  freeing you from manual operations and enabling true
                  automation across all processes. Partner with us to transform
                  your operations and achieve unparalleled efficiency.
                </p>
              </div>
              <div className="  px-5 md:p-0 md:w-[40%] w-full  lg:my-6 lg:mx-9 2xl:mx-20">
                <Image src={businessdev} alt="businessdev " />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="mt-[36px] lg:mt-16">
        <div className="container m-auto w-[90%] ">
          <div className="lg:flex lg:justify-between  block  md:mx-auto ">
            <h3 className="text-center lg:text-left lg:w-[40%] text-[20px] font-semibold text-bgPrimaryRed  lg:text-[36px] ">
              Our DevOps Services Help You
            </h3>
            <div className="lg:flex relative lg:h-[300px] lg:justify-between lg:w-[75%] mt-3 lg:m-0">
              <div className="bg-textDarkBlue relative h-[250px] lg:h-auto  p-3 rounded-t-[12px] lg:rounded-t-none lg:rounded-bl-[12px] lg:rounded-tl-[12px] lg:w-[33.3%]">
                <h5 className="text-textWhite text-[24px] font-medium 2xl:w-[70%]">
                  Improve collaboration and communication within teams
                </h5>
                <div className="flex justify-end">
                  <Image
                    src={devopsteam}
                    alt="qualityprofessional"
                    className="absolute right-2 bottom-3"
                  />
                </div>
              </div>
              <div className="bg-bgPrimaryRed relative h-[250px] lg:h-auto p-3 lg:w-[33.3%]">
                <h5 className="text-textWhite text-[24px] font-medium">
                  Make it easier for your business to scale
                </h5>
                <div className="flex justify-end">
                  <Image
                    src={devopsbussiness}
                    alt="qualityleadership"
                    className="absolute right-2 bottom-3 "
                  />
                </div>
              </div>
              <div className="bg-bgLightWhite h-[250px] lg:h-auto p-3 rounded-b-[12px] lg:rounded-bl-none lg:rounded-r-[12px] lg:w-[33.3%]">
                <h5 className="text-textBlack text-[24px] lg:text-[20px] xl:text-[24px] font-medium lg:w-[70%]">
                  Deliver better customer experience
                </h5>
                <div className="flex justify-end">
                  <Image
                    src={devopsdeliver}
                    alt="qualitysatisfaction"
                    className="absolute right-2 bottom-3"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      {/* ------------------devops service help------------------ */}
      <section className="m-auto w-[80%] mt-20 text-center">
        <h3 className=" text-gradient text-[24px] md:text-[32px] font-semibold leading-[48px] text-center">
          Our DevOps Services Help You
        </h3>

        <div className="flex flex-col md:flex-row justify-between  gap-5 w-[90%] m-auto mt-10">
          <div className=" hover:shadow-inset-bottom  w-[100%] md:w-[30%] flex-1 content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]">
            <div className="flex flex-col  items-center">
              <Image
                src={devopsteam}
                alt="devopsteam"
                className="text-[#ABABAF] filter brightness-50"
              />
            </div>
            <h5 className=" text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Improve collaboration and communication within teams
            </h5>
          </div>
          <div className="w-[100%] md:w-[30%] flex-1 p-[42px] rounded-[12px] hover:shadow-inset-bottom  content-center border-[0.5px] border-[#283A6A1F]">
            <div className="flex  flex-col  items-center">
              <Image
                src={devopsbussiness}
                alt="devopsbussiness"
                className="text-[#ABABAF] filter brightness-50"
              />
            </div>

            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Make it easier for your business to scale
            </h5>
          </div>
          <div className="w-[100%] md:w-[30%] flex-1 p-[42px]  hover:shadow-inset-bottom rounded-[12px] content-center border-[0.5px] border-[#283A6A1F]">
            <div className="flex  flex-col  items-center">
              <Image
                src={devopsdeliver}
                alt="devopsdeliver"
                className="text-[#ABABAF] filter opacity-55"
              />
            </div>
            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6  font-normal">
              Deliver better customer experience
            </h5>
          </div>
        </div>
      </section>

      {/* -----devops service----------------------- */}
      <Devopsservice />

      {/* ----------------our tech----------------------- */}

      <section className=" mt-[46px] lg:[60px]">
        <div className=" m-auto w-[80%]">
          <h1 className=" text-gradient text-2xl lg:text-[42px] font-bold text-center  mb-[24px]">
            Our Tech Stack
          </h1>
          <div className="flex items-center justify-around flex-wrap w-[100%]">
            <Image
              src={splunk}
              alt="splunk"
              className="w-[30%] sm:w-[27%] lg:w-[15%] p-2 md:p-2"
            />
            <Image
              src={kubernetes}
              alt="kubernetes"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:pl-16 md:pb-5 md:ml-[-50px] lg:ml-5"
            />
            <Image
              src={junit}
              alt="junit"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-10"
            />
            <Image
              src={jira}
              alt="jira"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-10"
            />

            <Image
              src={nagios}
              alt="nagios"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:px-10"
            />
            <Image
              src={ansible}
              alt="ansible"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-8"
            />
            <Image
              src={maven}
              alt="maven"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-10"
            />
            <Image
              src={jenkins}
              alt="jenkins"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2  md:p-10"
            />
            <Image
              src={redhat}
              alt="redhat"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-10"
            />
            <Image
              src={openstack}
              alt="openstack"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-10"
            />
            <Image
              src={docker}
              alt="docker"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-10"
            />
            <Image
              src={gitlab}
              alt="gitlab"
              className="w-[30%] sm:w-[27%] lg:w-[22%] p-2 md:p-10"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
