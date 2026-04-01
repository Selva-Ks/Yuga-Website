import React from "react";
import Link from "next/link";
import Image from "next/image";
import contentData from "../components/data/RecentBlogs.json";
import blogarrow from "../public/blogs/blog-arrow.svg";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const RecentBlogs = ({ currentURL }) => {
  const filteredData = contentData
    .filter((item) => item.name !== currentURL)
    .slice(0, 6);
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };
  return (
    <>
      <h3 className=" blog-rec lg:text-4xl text-xs ml-10 sm:text-lg font-semibold text-textDarkBlue">
        Recent Articles:
      </h3>
      <section className="p-5 lg:p-[30px]  bg-[#ffffffec] rounded-[4px]  w-[100%]">
        <Carousel
          responsive={responsive}
          itemClass="carousel-item-padding-40-px"
          arrows={true}
        >
          {filteredData.map((item, index) => (
            <div className="box-shadow" key={index}>
              <div className="mt-3 lg:mt-5 ml-5  relative ">
                <Link href={`/${item.name}`}>
                  <div className="relative">
                    <Image
                      src={item.imglink}
                      alt="blogarrow"
                      className="w-[13px] w-full"
                      width={13}
                      height={13}
                    />
                    <h4 className="text-[12px] lg:px-2 tracking-wider lg:py-1 absolute top-[0px] left-[0%] text-[#fff] bg-bgPrimaryRed">
                      {item.category}
                    </h4>
                    {/* <div className="cus-css">
                      <h4 className="lg:text-[14px] text-center sm:text-base px-1  py-1 absolute bottom-[5%] left-[-10px] font-semibold  text-[#031555] bg-[#e3e6ed]">
                        {item.timeLimit}
                      </h4>
                    </div> */}
                  </div>
                  <h5 className="lg:text-md  sm:text-base  line-clamp-2  font-semibold text-textDarkBlue mt-1 ">
                    {item.heading}
                  </h5>
                  <p className="lg:text-sm  sm:text-base  font-normal text-textBlack mt-3 line-clamp-2">
                    {item.content}
                  </p>
                  <button className="mt-3">
                    <p className="flex items-center text-xs  sm:text-base md:text-sm font-semibold text-textgray">
                      {item.title}{" "}
                      <span className="pl-2  group-hover:pl-3 transition-all">
                        <Image
                          src={blogarrow}
                          alt="blogarrow"
                          className="w-[13px] sm:w-4 md:w-full"
                          width={13}
                          height={13}
                        />
                      </span>
                    </p>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </Carousel>
      </section>
    </>
  );
};

export default RecentBlogs;
