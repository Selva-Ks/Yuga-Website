import Image from "next/image";
import googlecloud from "../../public/service-cloud/logos/google-cloud.svg";
import alibabacloud from "../../public/service-cloud/logos/alibaba-cloud.svg";

import chef from "../../public/service-cloud/logos/chef.svg";
import elasticserch from "../../public/service-cloud/logos/elasticserch.svg";
import grafana from "../../public/service-cloud/logos/grafana.svg";
import ionos from "../../public/service-cloud/logos/ionos.svg";

import kibana from "../../public/service-cloud/logos/kibana.svg";
import logstash from "../../public/service-cloud/logos/logstash.svg";
import nagios from "../../public/service-cloud/logos/nagios.svg";
import prometheus from "../../public/service-cloud/logos/prometheus.svg";

import sonarqube from "../../public/service-cloud/logos/sonarqube.svg";
import terraform from "../../public/service-cloud/logos/terraform.svg";
import zabbix from "../../public/service-cloud/logos/zabbix.svg";
import jenkins from "../../public/service-cloud/logos/jenkins.svg";

import scaleway from "../../public/service-cloud/logos/scaleway.svg";
import aws from "../../public/service-cloud/logos/aws.svg";
import azure from "../../public/service-cloud/logos/azure.svg";
import digitalocean from "../../public/service-cloud/logos/digital-ocean.svg";
// import tick from "../../public/icons/tick.svg";
import caresoft from "../../public/logos/caresoft.svg";
import digi from "../../public/logos/digi.svg";
import blueendeavour from "../../public/logos/blue-endeavour.svg";
import midf from "../../public/logos/midf.svg";
import migrationcloud from "../../public/logos/migrationcloud.svg";
import cadonix from "../../public/logos/cadonix.svg";
import Sodexo from "../../public/logos/Sodexo.svg";
import Daemon from "../../public/logos/Daemon.svg";
import cloudenchaded from "../../public/logos/cloud-enchaded.svg";
import clouddata from "../../public/logos/cloud-data.svg";
import cloudproductivity from "../../public/logos/cloud-productivity.svg";
import Header from "@/components/Header";
import Form from "@/components/Form";
import Client from "@/components/client";
import Footer from "@/components/Footer";
import React from "react";
import Head from "next/head";

import cloudmod from "../../img/cloud_modernization/cloud_mod.jpg";
import clouduae from "../../img/cloud_modernization/cloud_UAE.png";
import Cloudservice from "@/components/Cloudservice";

export default function Cloud() {
  const boxStyles = {
    container: "container m-auto hidden",
    boxContainer: "flex overflow-x-scroll no-scrollbar p-2",
    box: "flex-none w-[550px] mr-8 py-2 rounded-[20px] delay-500 snap-align-start bg-white shadow-[1px_3px_8px_3px_rgba(0,0,0,0.10)]",
  };

  const boxes = [
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={caresoft} alt="caresoft" className="my-[20px] ml-3" />

          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">
              Caresoft Global Private Limited
            </h1>
            <h4 className="font-medium text-base mt-2">
              Cloud Migration to AWS
            </h4>
            <p className="font-normal text-xs mt-2 ">
              Pirai Infotech provided a roadmap for migrating workloads to AWS
              and conducted a proof of concept (POC) to validate our
              architecture. We successfully performed a Lift & Shift migration
              and utilized AWS resources, including Lambda, EC2, ELB, EBS, RDS,
              Route53, SES, ACM, ASG, and LC to achieve BCP and DR with defined
              RTO and RPO.
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={digi} alt="digi" className="my-[20px] ml-3" />
          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">Digi Telecommunications</h1>
            <h4 className="font-medium text-base mt-2">CRM Platform in AWS</h4>
            <p className="font-normal text-xs mt-2 ">
              Digi needed a secure and scalable platform on AWS. Pirai Infotech
              designed and implemented a robust, secure, automated, and scalable
              infrastructure for hosting their CRM application. As the
              end-to-end platform owner on AWS, we host the CRM application.
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image
            src={blueendeavour}
            alt="blueendeavour"
            className="my-[20px] ml-3"
          />
          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">Blue Endeavour Ltd</h1>
            <h4 className="font-medium text-base mt-2">
              Hybrid Cloud Development
            </h4>
            <p className="font-normal text-xs mt-2 ">
              Pirai Infotech migrated workloads to AWS while integrating Domain
              Controllers in the VMware environment, bridging on-premise and
              cloud infrastructure.
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={cadonix} alt="cadonix" className="my-[20px] ml-3" />
          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">
              Cadonix Software Development
            </h1>
            <h4 className="font-medium text-base mt-2">
              Multi Cloud Deployment
            </h4>
            <p className="font-normal text-xs mt-2 ">
              We proposed a hybrid network leveraging Alibaba Cloud and AWS,
              with AWS serving as the source environment for the application. By
              utilizing Alibaba&apos;s CEN service, we established a reverse
              proxy network that connects back to Alibaba Cloud in Frankfurt.
              Additionally, we implemented a reverse proxy in Frankfurt to route
              traffic to AWS in Ireland, where the application is hosted.
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={midf} alt="midf" className="my-[20px] ml-3" />
          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">MIDF Financial Services</h1>
            <h4 className="font-medium text-base mt-2">
              Monitoring Stack Implementation
            </h4>
            <p className="font-normal text-xs mt-2 ">
              We implemented a comprehensive monitoring solution using
              Elasticsearch, Logstash, and Kibana to monitor all components of
              their data store solution. Using the Elastic Stack, they can
              monitor CPU and memory usage, logs, error messages, and more from
              all applications and virtual machines. We also created
              configurable and customized dashboards for machines and drill-down
              dashboards for applications.
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image
            src={migrationcloud}
            alt="migrationcloud"
            className="my-[20px] ml-3"
          />
          <div className="mt-2 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">
              Contract IO Technology,
              <br /> Information and Internet
            </h1>
            <h4 className="font-medium text-base ">
              Cloud Migration & Application Containerization
            </h4>
            <p className="font-normal text-xs  ">
              Pirai Infotech migrated the workload from GCP to Azure and
              containerized their application using Docker. We utilized
              Terraform for Infrastructure as Code implementation. The complete
              stack was automated using CI/CD (Jenkins). Furthermore, we
              implemented SonarQube to enhance code quality.
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={Sodexo} alt="Sodexo" className="my-[20px] ml-3" />
          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">Sodexo</h1>
            <h4 className="font-medium text-base mt-2">
              Micro-services Transformation & Migration to Azure
            </h4>
            <p className="font-normal text-xs mt-2 ">
              We proposed a scalable microservices architecture using Azure AKS,
              enabling on-demand scaling of individual modules without impacting
              the ecosystem. We migrated the monolithic application to Azure
              cloud to leverage multi-geography deployment and dynamic scaling
              through Azure Kubernetes Service (AKS)
            </p>
          </div>
        </div>
      ),
    },
    {
      category: "cloud",
      content: (
        <div className=" flex items-center bg-textprimarywhite">
          <Image src={Daemon} alt="Daemon" className="my-[20px] ml-3" />
          <div className="mt-3 mr-3 ml-6 ">
            <h1 className="text-xl font-semibold">
              Daemon Information Technology <br />& Services
            </h1>
            <h4 className="font-medium text-base mt-2">
              DevOps Transformation
            </h4>
            <p className="font-normal text-xs mt-2 ">
              Daemon sought to manage the AWS workload and automate cloud
              deployment and pipelines for business application deployment.
              Pirai Infotech utilized Terraform for Infrastructure as Code and
              Chef for server configuration management in AWS. We implemented
              CI/CD using Jenkins and Docker for application deployment.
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
          Transform Your Business with Pirai Infotech&apos;s Cloud Solutions and
          Application Services
        </title>
        <meta
          name="description"
          content="Maximize the Efficiency of Your Operations with Our Comprehensive Cloud Services and Application Solutions."
        />
        <meta
          name="keywords"
          content="Cloud Solutions, Cloud Computing, Cloud Migration, Cloud Security, Cloud Management."
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/cloud/" />
      </Head>
      <Header />
      <div className="hidden lg:block lg:relative lg:before:content-[''] lg:before:block lg:before:absolute before:bg-contain xl:before:w-[320px] lg:before:w-[320px] lg:before:h-[450px] xl:before:h-[500px] 2xl:before:h-[500px] lg:before:bg-cloud_page_bg_image lg:before:bg-no-repeat lg:before:top-[-50px] 2xl:before:top-[-90px] lg:before:-z-50"></div>
      <section className="mt-[35px] lg:mt-[160px] 2xl:mt-[200px] lg:flex lg:justify-between lg:items-center">
        <div className=" mx-auto w-[80%]">
          <div className="w-full text-center lg:items-center lg:text-left lg:w-[40%] lg:mt-[50px] xl:w-[40%] xl:mt-[90px] 2xl:w-[45%]">
            <h1 className=" text-gradient text-4xl leading-[50px] md:text-5xl lg:text-4xl xl:text-5xl font-bold md:leading-[60px]">
              Cloud Modernizations services
            </h1>
            <h3 className=" font-normal text-[#283A6A] text-[20px] mt-3 leading-[30px]">
              Elevate your business with scalable and secure cloud solutions.
              Cut costs on costly IT hardware, software, and maintenance
              significantly.
            </h3>
          </div>
        </div>
        <div className="mt-10 lg:absolute lg:right-0 lg:w-[53%] flex justify-center lg:justify-end m-auto w-[90%]">
          <Image
            src={cloudmod}
            alt="cloudmod"
            className="lg:w-[100%] lg:h-[360px] md:w-[370px]   w-[500px] lg:mt-[50px] 
            xl:h-[460px] rounded-[30px] md:rounded-none mx-auto"
          />
        </div>
      </section>

      <section className="mt-[49px] lg:mt-[150px] 2xl:mt-[250px]">
        <div className=" m-auto w-[80%]">
          <div className=" bg-grad  rounded-[50px] px-[2%] py-[2%]">
            <h2 className="font-semibold text-[32px] md:[24px] text-center pt-5 leading-[48px] text-[#FFFFFF]">
              Enhance Security & Lower Upfront Costs with Customized IT
              Architecture in UAE
            </h2>
            <div className="lg:flex lg:items-center">
              <div className="px-5 md:p-0 lg:my-1 lg:mx-9 2xl:mx-20">
                <Image
                  src={clouduae}
                  alt="clouduae"
                  className="md:w-[100%] w-full"
                />
              </div>
              <div className="">
                <p className="text-[#EFF0F4] text-[18px] p-5 font-normal">
                  Discover the transformative power of cloud computing with
                  Pirai Infotech. Our expertise helps reduce IT overheads
                  through agile technology, optimizing your IT resource
                  utilization. Leverage our extensive services and strategic
                  partnerships with top cloud vendors to access custom solutions
                  tailored to your business&apos;s scale and needs.
                </p>
                <p className=" text-[#EFF0F4] text-[18px] pt-2 pl-5 font-normal">
                  We also offer in-depth training and support programs to ensure
                  a seamless transition and fully harness the cloud&apos;s
                  potential. From onboarding to ongoing assistance, our team is
                  dedicated to empowering your business to excel in the digital
                  age.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------cloud service you gain--------------- */}

      <section className="m-auto w-[80%] mt-20 text-center">
        <h3 className=" text-gradient text-[24px] md:text-[32px] font-semibold leading-[48px] text-center">
          You gain from Our Cloud Services
        </h3>
        <div className="flex flex-col md:flex-row justify-between  gap-5 w-[90%] m-auto mt-10">
          <div className=" hover:shadow-inset-bottom  w-[100%] md:w-[30%] flex-1 content-center p-[42px]  rounded-[12px] border-[0.5px] border-[#283A6A1F]">
            <div className="flex flex-col  items-center">
              <Image
                src={cloudenchaded}
                alt="cloudenchaded"
                className="filter brightness-50"
              />
            </div>
            <h5 className=" text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Enhanced security
            </h5>
          </div>
          <div className="w-[100%] md:w-[30%] flex-1 p-[42px] rounded-[12px] hover:shadow-inset-bottom  content-center border-[0.5px] border-[#283A6A1F]">
            <div className="flex  flex-col  items-center">
              <Image
                src={clouddata}
                alt="clouddata"
                className="filter brightness-50"
              />
            </div>
            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6 font-normal">
              Complete control of your data & resources
            </h5>
          </div>
          <div className="w-[100%] md:w-[30%] flex-1 p-[42px]  hover:shadow-inset-bottom rounded-[12px] content-center border-[0.5px] border-[#283A6A1F]">
            <div className="flex  flex-col  items-center">
              <Image
                src={cloudproductivity}
                alt="cloudproductivity"
                className="filter opacity-55"
              />
            </div>
            <h5 className="text-[#ABABAF] mt-3 text-[16px] leading-6  font-normal">
              Improved Organizational productivity
            </h5>
          </div>
        </div>
      </section>
      {/* --------------------Cloud Enablement Services-------------- */}

      <Cloudservice />
      {/* ---------------------OUr tech------------------ */}

      <div>
        <div className="container m-auto mb-10 lg:mb-20 hidden">
          <h2 className="text-2xl lg:text-[42px] font-semibold text-textDarkBlue mt-11 lg:mt-[90px] text-center">
            OUR PROJECTS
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
          <h1 className=" text-gradient text-2xl lg:text-[42px] font-bold text-center mb-[24px]">
            Our Tech Stack
          </h1>

          <div className="flex justify-between items-center flex-wrap w-[90%] mx-auto ">
            <div className="w-[35%] sm:w-[27%] lg:w-[22%]  p-1 md:px-10">
              <Image src={googlecloud} alt="googlecloud" className="" />
            </div>
            <div className="w-[35%] sm:w-[27%] lg:w-[20%] p-1 md:px-10 ">
              <Image src={aws} alt="aws" className=" " />
            </div>
            <div className="w-[35%] sm:w-[27%] lg:w-[20%] p-1 md:px-10">
              <Image src={azure} alt="azure" className="" />
            </div>

            <div className="w-[35%] sm:w-[27%] lg:w-[20%] p-1 pr-8 md:px-10">
              <Image src={digitalocean} alt="digitalocean" className="" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[20%] p-2 md:px-10">
              <Image src={alibabacloud} alt="alibabacloud" className=" " />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 md:px-10">
              <Image src={jenkins} alt="digitalocean" className="" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 md:px-10">
              <Image src={chef} alt="googlecloud" className="" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 md:px-10">
              <Image src={elasticserch} alt="azure" className="" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 md:px-10">
              <Image src={grafana} alt="aws" className="md:py-[20px]" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 md:px-10">
              <Image
                src={prometheus}
                alt="digitalocean"
                className="md:py-[20px]"
              />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 md:px-10">
              <Image src={kibana} alt="googlecloud" className="md:py-[20px]" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 md:px-10">
              <Image src={logstash} alt="azure" className="md:py-[20px]" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 sm:px-5 md:px-10">
              <Image src={nagios} alt="aws" className="md:py-[20px]" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[22%] p-2 sm:px-5 md:px-10">
              <Image src={ionos} alt="digitalocean" className="md:py-[20px]" />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[20%] p-2 sm:px-5 md:px-10">
              <Image
                src={sonarqube}
                alt="googlecloud"
                className="md:py-[20px]"
              />
            </div>

            <div className="w-[40%] sm:w-[27%] lg:w-[20%] p-2 md:px-10">
              <Image src={terraform} alt="azure" className="md:py-[20px]" />
            </div>

            <div className="flex  items-center  justify-between sm:ml-24 mx-auto md:ml-28 lg:ml-auto sm:w-[50%] lg:w-[50%] lg:mt-10">
              <div className="w-[40%] sm:w-[35%] md:w-[30%]  lg:w-[50%] flex justify-center ">
                <Image src={scaleway} alt="scaleway" className="" />
              </div>

              <div className="w-[40%] sm:w-[35%] md:w-[30%] lg:w-[50%] flex lg:justify-center ">
                <Image src={zabbix} alt="aws" className="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
