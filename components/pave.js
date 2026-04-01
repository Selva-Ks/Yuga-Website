import React from "react";

export default function Pave({ title, titleSpan }) {
  return (
    <section className=" w-[80%] m-auto pt-16">
        <h2 className="text-gradient text-[24px] md:text-[32px] font-semibold rounded-[48px] text-center ">
          {title}
        </h2>
        {/* <p className="text-[16px] mt-5 text-[#283A6A]  font-normal leading-[24px] text-center ">
          Pirai Infotech&apos;s three-pronged approach revolutionizes cloud
          services, setting <br></br> new benchmarks of excellence and client
          delight.
        </p> */}
        <div className="flex flex-col md:flex-row justify-evenly mt-11 gap-3">
          <div className="bg-grad1 border-[0px]  rounded-[30px] flex-1 py-[20px] px-[10px] ">
            <h4 className="font-medium text-[18px] text-[#FFFFFF] text-center">
              End-to-End Services
            </h4>
            <p className="font-normal text-sm mt-3 rounded-[21px] text-[#FFFFFF] text-center">
              We offer cutting-edge comprehensive services in cloud technology,
              right from strategy to deployment, ensuring convenience and peace
              of mind. Trust our competent team to meet all your needs under one
              roof.
            </p>
          </div>

          <div className="bg-grad1 border-[0px]  rounded-[30px] flex-1 py-[20px] px-[10px] ">
            <h4 className="font-medium text-[18px] text-[#FFFFFF] text-center">
              Worldwide Reach
            </h4>
            <p className="font-normal text-sm mt-3 rounded-[21px] text-[#FFFFFF] text-center">
              With delivery centers in India, Malaysia, Germany, England, and
              the U.S., we offer time zone advantages, cultural insights, and
              prompt support no matter where you are located. Our strategic
              setup ensures efficient service delivery tailored to your specific
              needs.
            </p>
          </div>

          <div className="bg-grad1 border-[0px]  rounded-[30px] flex-1 py-[20px] px-[10px] ">
            <h4 className="font-medium text-[18px] text-[#FFFFFF] text-center">
              Unrivaled Professional Excellence
            </h4>
            <p className="font-normal text-sm mt-3 rounded-[21px] text-[#FFFFFF] text-center">
              With 6+ years of delivering exceptional cloud solutions globally,
              we are your reliable partner for success. We offer you extensive
              global market experience, a tailored business approach, and an
              unwavering commitment to faster time to market and cost
              efficiency.
            </p>
          </div>
        </div>
    </section>
  );
}
