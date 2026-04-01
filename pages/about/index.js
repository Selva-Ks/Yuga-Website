import Header from "@/components/Header";
import Image from "next/image";
import Footer from "@/components/Footer";
import Form from "@/components/Form";
import Head from "next/head";
import vision from "../../public/icons/vision_icon.svg";
import mision from "../../public/icons/mision_icon.svg";
import Founder from "../../components/founder";
import Sliders from "@/components/Sliders";

export default function About() {
  return (
    <>
      <Head>
        <title>Innovating Cloud Solutions | Pirai Infotech</title>
        <meta
          name="description"
          content="Explore the journey of Pirai Infotech, a global leader in cloud solutions. Discover our milestones, success cornerstones, and inclusive culture."
        />
        <meta
          name="keywords"
          content="Pirai Infotech, Cloud solutions, Digital transformation, Global leader, Success milestones, Technology innovation"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/about/" />
      </Head>
      <Header />

      {/* ----------------------------------   About Us -------------------------------------------------------------- */}
      <section className="relative mx-auto h-[500px] w-[100%] lg:w-[80%] mt-[10%] ">
        <div className="absolute inset-0 overflow-hidden rounded-[30px]">
          <video
            className="w-full h-full object-cover m-auto "
            autoPlay
            muted
            loop
          >
            <source src="/images/about_top_vid_mp4.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      {/* ------------------------our Story----------------- */}

      <section className="w-[80%] m-auto lg:mt-[140px] mt-[60px]">
        <div className="bg-grad rounded-[50px] px-[5%] py-[5%] text-center">
          <h2 className="font-semibold text-[32px] pt-5 leading-[48px] text-[#FFFFFF]">
            Our Story
          </h2>
          <p className="text-[#EFF0F4] text-[18px] p-5 font-normal">
            YUGA ERP has over 20 years of experience in the UAE, YUGA ERP
            provides user-friendly ERP solutions for small and medium
            enterprises. The company simplifies business processes, focusing on
            efficient implementation and training.
            <br />
            <br></br>
            Pirai Infotech began with a vision to revolutionize the digital
            world through advanced cloud solutions. With remarkable growth and
            specialization in cloud technology, Pirai has dedicated over 250,000
            man-hours to automation, serving diverse industries including
            retail, telecom, and banking.
            <br />
            <br />
            Pirai Infotech and YUGA ERP partner to combine cutting-edge IT
            solutions with practical ERP expertise. Together, they deliver
            comprehensive digital transformation services, improving business
            operations and fostering growth.
          </p>
        </div>
      </section>

      {/* ----------------------------journey of pirai new section ------ */}
      <section className=" md:flex w-[80%] justify-between gap-3 m-auto lg:pt-[140px] pt-[60px]">
        <div className="md:w-[50%] shadow-inset-new px-6 py-7 rounded-xl  mb-10">
          <div className="flex justify-between">
            <h3 className="text-gradient text-[24px] font-[600] leading-[36px] text-center">
              Vision
            </h3>
            <Image
              src={vision}
              alt="vision"
              className="md:w-[50%] w-[32px] h-[32px]"
            />
          </div>
          <p className="text-[16px] font-normal pt-3 text-[#283A6A]  leading-[24px] text-left">
            Together, we aim to provide enterprises with innovative technology
            solutions, enabling us to focus on our core business. By delivering
            accurate and high-quality services, we strive to become an industry
            leader in the region.
          </p>
        </div>
        <div className="md:w-[50%] shadow-inset-new px-6 py-7 rounded-xl  mb-10">
          <div className="flex justify-between">
            <h3 className="text-gradient text-[24px] font-[600] leading-[36px] text-center">
              Mission
            </h3>
            <Image src={mision} alt="vision" className="w-[32px] h-[32px]" />
          </div>
          <p className="text-[16px] font-normal text-[#283A6A] pt-3 leading-[24px] text-left">
            Together, we drive digital transformation by enhancing operations,
            infrastructure, and security. Our comprehensive solutions turn data
            into actionable insights, helping small and medium-sized businesses
            overcome challenges and succeed.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------our success --------------------------------------- */}
      {/* <OurServices /> */}
      {/* ----------------------------------------------------------Founder-------------------------------- */}
      <Founder />
      {/* -----------------------------------------sliders---------------------------- */}
      <Sliders />
      {/* ---------------------------------------------------Form------------------------------ */}
      <Form />

      {/* ---------------------------------------------------Footer------------------------------ */}
      <Footer />
    </>
  );
}
// export default About;
