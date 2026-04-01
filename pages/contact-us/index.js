import Header from "@/components/Header";
import Image from "next/image";
import india from "../../public/icons/india.svg";
import malaysia from "../../public/icons/malaysia.svg";
import germany from "../../public/icons/germany.svg";
import unitedkingdom from "../../public/icons/united-kingdom.svg";
import unitedstates from "../../public/icons/united-states (2).svg";
import Footer from "@/components/Footer";
import Map from "@/components/Map";
import Form from "@/components/Form";
import Head from "next/head";
import Callico from "../../img/pirai_call.svg";
import Piraimail from "../../img/pirai_mail.svg";

export default function About() {
  const imgUrl = process.env.NEXT_PUBLIC_BLOG_URL;
  return (
    <>
      <Head>
        <title>
          Get in Touch: Your Gateway to IT Solutions | Pirai Infotech
        </title>
        <meta
          name="description"
          content="Explore the journey of Pirai Infotech, a global leader in cloud solutions. Discover our milestones, success cornerstones, and inclusive culture."
        />
        <meta
          name="keywords"
          content="Pirai Infotech, Cloud solutions, Digital transformation, Global leader, Success milestones, Technology innovation"
        />
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        ></meta>
        <link rel="icon" href="/title.png" type="image/png" />
        <link rel="canonical" href="https://www.piraiyuga.com/contact-us/" />
      </Head>
      <Header />

      {/* -----------------------------------------------Global Reach----------------------------------- */}

      <section className="mt-[10%] lg:w-[80%] m-auto lg:mb-[0px] hidden">
        <div className="pt-10 bg-grad lg:rounded-[12px] lg:shadow-[0px_5px_5px_4px_rgba(0,0,0,0.10)] lg:justify-between">
          <div className="pl-[2%]">
            <h1 className="text-center text-[#ffffff] text-[25px] md:text-[35px] font-semibold ">
              Ready to take your business to the next level?
            </h1>
            {""}
          </div>
          <div className="sm:flex items-center justify-center pt-5 pb-0 md:pb-10">
            <div className="flex items-center">
              <Image
                src={Callico}
                width={10}
                height={10}
                alt="Divider Image"
                className="w-[100%] sm:w-[20%]  bg-[#ffffff] rounded-[20px] p-[10px]"
              />
              <h6 className="text-[#ffffff] pl-3">
                058 100 1271 <br />
                058 100 1272 <br /> 058 100 1271
              </h6>
            </div>
            <div className="flex items-center justify-center sm:ml-3 pl-5">
              <Image
                src={Piraimail}
                width={10}
                height={10}
                alt="Divider Image"
                className=" sm:w-[20%] w-[100%] bg-[#ffffff] rounded-[20px] p-[10px]"
              />
              <h6 className="text-[17px] font-medium text-[#ffffff] pl-3  ">
                <a href="mailto:connect@piraiinfo.com">sales@piraiyuga.com</a>
              </h6>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-10">
        <Form />
      </section>

      {/* ---------------------------------------------------Footer------------------------------ */}
      <Footer />
    </>
  );
}
