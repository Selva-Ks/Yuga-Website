import { useState, React } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Form from "@/components/Form";
import blogarrow from "../../public/blogs/blog-arrow.svg";
import Link from "next/link";
import Head from "next/head";
import { Input } from "antd";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import { Pagination } from "antd";

const { Search } = Input;
export default function Blogs() {
  const contentData = [
    {
      id: 7,
      name: "Revolutionising-eCommerce",
      category: "AI/ML",
      timeLimit: "Aug 2024",
      image3: blogarrow,
      blogimage: "/images/PY_ecommerce/py_ecommerce_1.jpg",
      heading:
        "Revolutionising eCommerce: How AI/ML Technologies Drive Success",
      content:
        "In the fast-paced world of eCommerce, leveraging the latest technologies is crucial for staying competitive and meeting the evolving demands of customers.",
      title: "Learn more",
    },
    {
      id: 6,
      name: "The-AI-Driven-Transportation-Revolution",
      category: "AI/ML",
      timeLimit: "Aug 2024",
      image3: blogarrow,
      blogimage: "/images/AI_Transport/py_ai_trans.jpg",
      heading: "The AI-Driven Transportation Revolution",
      content:
        "These technologies are not only enhancing efficiency and safety but also redefining how we interact with transportation systems.",
      title: "Learn more",
    },
    {
      id: 5,
      name: "Revolutionizing-Finance-Claim-Processing",
      category: "AI/ML",
      timeLimit: "Aug 2024",
      image3: blogarrow,
      blogimage: "/images/PY_fintech_banner/py_fintech_banner.jpg",
      heading: "Revolutionizing Finance Claim Processing",
      content:
        "Handling finance claims is often a daunting task that demands meticulous attention to detail and the management of an incredible amount of information.",
      title: "Learn more",
    },
    {
      id: 4,
      name: "DNS-Spoofing",
      category: "Security",
      timeLimit: "Jul 2024",
      image3: blogarrow,
      blogimage:
        "https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/dns-spoofing-blog-bnr.jpg",
      heading: "Domain Name Server (DNS) Spoofing",
      content:
        "DNS Spoofing is a type of attack in which the DNS records are altered to redirect the online traffic to a spoofed.",
      title: "Learn more",
    },
    {
      id: 3,
      name: "Ransomware-Understanding-the-Modern-Digital-Threat",
      category: "Cybersecurity",
      timeLimit: "May 2024",
      image3: blogarrow,
      blogimage:
        "https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/pirai_ram_ware_bnr.jpg",
      heading: "Ransomware: Understanding the Modern Digital Threat",
      content:
        "In the first part of this blog series, we explored the critical role of VAPT in strengthening your organization's defenses against cyberattacks..",
      title: "Learn more",
    },
    {
      id: 2,
      name: "Understanding-and-Preventing-Man-in-the-Middle-MITM-Attacks",
      category: "Cybersecurity",
      timeLimit: "May 2024",
      image3: blogarrow,
      blogimage:
        "https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/pirai_mitm_blog_bnr.jpg",
      heading: "Understanding and Preventing Man-in-the-Middle (MITM) Attacks",
      content:
        "Man-in-the-Middle (MITM) attacks pose a significant threat, allowing attackers to eavesdrop on communication channels and potentially steal confidential information.",
      title: "Learn more",
    },
    {
      id: 1,
      name: "Security-Requirements-for-a-DevOps-Workflow",
      category: "DevOps",
      timeLimit: "Apr 2024",
      image3: blogarrow,
      blogimage:
        "https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/pirai_blg_devops_hdr_bnr_1.jpeg",
      heading: "Security Requirements for a DevOps Workflow",
      content:
        "The software development landscape is a whirlwind of agility. DevOps, a methodology that merges development (Dev) and operations (Ops), has become the go-to approach for delivering applications faster and more efficiently...",
      title: "Learn more",
    },
  ];

  const [isTechnologyActive, setTechnologyActive] = useState("all");
  const [tempSearchFilter, setTempSearchFilter] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchFilter, setSearchFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    setTechnologyActive(filter);
    setPage(1);
  };
  const handlePaginationClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchFilter(value);
    setTempSearchFilter(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchFilter(tempSearchFilter);
    setPage(1);
  };
  const filteredBoxes = contentData.filter((box) => {
    const { category, heading, subHeading, content, title } = box;
    const trimAndLowerCase = (str) => str.trim().toLowerCase();
    const filterByCategory =
      activeFilter === "all" ||
      trimAndLowerCase(box.category) === trimAndLowerCase(activeFilter);

    const filterBySearch =
      searchFilter === "all" ||
      trimAndLowerCase(category).includes(trimAndLowerCase(searchFilter)) ||
      trimAndLowerCase(heading).includes(trimAndLowerCase(searchFilter)) ||
      trimAndLowerCase(content).includes(trimAndLowerCase(searchFilter)) ||
      trimAndLowerCase(title).includes(trimAndLowerCase(searchFilter));
    // Return true if both filters match
    return filterByCategory && filterBySearch;
  });

  const paginatedBoxes = filteredBoxes.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const hasResults = filteredBoxes.length > 0;

  const highlightSearchTerm = (text, searchTerm) => {
    if (!searchTerm) {
      return text;
    }

    const regex = new RegExp(`(${searchTerm})`, "gi");
    return text.split(regex).map((part, index) =>
      regex.test(part) ? (
        <span key={index} className="highlight">
          {part}
        </span>
      ) : (
        part
      )
    );
  };
  return (
    <>
      <Head>
        <title>Explore Insights and Updates | Pirai Yuga Blog</title>
        <meta
          name="description"
          content="Discover the latest trends, insights, and updates in technology, cloud solutions, quality engineering, and more."
        />
        <meta
          name="keywords"
          content="Technology trends, Insights, Blogs |  Pirai Yuga"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="title.png" type="image/png" />
      </Head>
      <Header />
      <ScrollProgressBar />
      <div className="px-[28px] bg-[#FFF9F9]">
        {/* ---------------------------- What are you looking for ------ */}
        <section className="lg:pt-[90px] ">
          <div className="max-sm:text-center lg:text-center pt-[10%] max-lg:text-center">
            <h1 className="max-md:text-3xl md:text-5xl max-sm:text-5xl  sm:text-5xl max-sm:font-semibold font-semibold  mb-5  text-[#42307D]">
              Explore Insightful Perspectives
            </h1>
          </div>
          <div className="flex mt-10 justify-center">
            <form onSubmit={handleSearch} className="flex ">
              <div className="relative serach-bar w-[300px] sm:w-[613px] ">
                <Search
                  className="input-search border border-solid border-[#1c1b1b33] rounded "
                  placeholder="What are You Looking for ?"
                  allowClear
                  size="large"
                  onChange={handleChange}
                  value={searchFilter}
                />
              </div>
            </form>
          </div>
          <div className="flex mt-4 lg:mt-5 justify-center">
            <div id="filter-buttons" className="flex flex-wrap">
              <button
                className={`rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base  ${
                  isTechnologyActive === "all"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("all")}
              >
                All
              </button>
              <button
                className={`rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base  mx-3 ${
                  isTechnologyActive === "Cloud"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("Cloud")}
              >
                Cloud
              </button>
              {/* <button
                className={` rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base  ${
                  isTechnologyActive === "Mobile"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("Mobile")}
              >
                Mobile
              </button> */}
              <button
                className={` rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base  mx-3 ${
                  isTechnologyActive === "Infra"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("Infra")}
              >
                Infra
              </button>
              {/* <button
                className={` rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base   ${
                  isTechnologyActive === "Flutter"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("Flutter")}
              >
                Flutter
              </button> */}
              <button
                className={` rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base  ml-3 ${
                  isTechnologyActive === "MLOps"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("MLOps")}
              >
                MLOps
              </button>
              <button
                className={` rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base  mx-3 ${
                  isTechnologyActive === "AI"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("AI")}
              >
                AI
              </button>
              <button
                className={` rounded-3xl text-textDarkBlue bg-bgLightWhite px-4 py-1 mt-2 cursor-pointer font-normal text-xs sm:text-base  ${
                  isTechnologyActive === "Security Testing"
                    ? "bg-bgPrimaryRed text-textWhite border border-none"
                    : ""
                }`}
                onClick={() => handleFilterClick("Security Testing")}
              >
                Insurance
              </button>
            </div>
          </div>

          <div
            className="md:w-[100%] md:mt-12 flex flex-wrap justify-around bg-no-repeat"
            style={{
              backgroundImage:
                'url("https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/Blog_Background_Pattern.svg")',
            }}
          >
            {paginatedBoxes.length > 0 ? (
              paginatedBoxes.map((item, index) => (
                <div
                  className="container w-[90%]  lg:w-[30%] pt-6 bg-cyan-500 shadow-cyan-500/50 "
                  key={index}
                >
                  <div
                    className={
                      "hover:shadow-xl  bg-textWhite p-5 shadow-lg rounded-lg"
                    }
                  >
                    <Link href={`/${item.name}`}>
                      <div className="relative">
                        <div className="">
                          <Image
                            src={item.blogimage}
                            width={10}
                            height={10}
                            alt="pirai blog"
                            className="w-[100%] h-[220px] object-cover"
                          />
                        </div>

                        <h4 className="lg:text-xs text-[10px] text-xs sm:text-base px-2 py-1 absolute top-[0%] left-[0%] text-[#fff] bg-bgPrimaryRed">
                          {item.category}
                        </h4>
                        {/* <div className="cus-css blg-pg-cus">
                        <h4 className="lg:text-base   text-center sm:text-base px-2  py-2 absolute bottom-[5%] left-[-10px] font-semibold  text-[#031555] bg-[#e3e6ed] ">
                          {item.timeLimit}
                        </h4>
                      </div> */}
                      </div>
                      <h5 className="lg:text-xl  sm:text-lg font-semibold text-textDarkBlue mt-1 line-clamp-2 ">
                        {highlightSearchTerm(item.heading, searchFilter)}
                      </h5>
                      <p className="lg:text-xl  sm:text-base font-normal text-textBlack mt-3 line-clamp-3">
                        {highlightSearchTerm(item.content, searchFilter)}
                      </p>
                      <button className="mt-3">
                        <p className="flex items-center text-xs sm:text-base md:text-xl font-semibold text-textgray">
                          {item.title}{" "}
                          <span className="pl-2  group-hover:pl-3 transition-all">
                            <Image
                              src={item.image3}
                              alt="blogarrow"
                              className="w-[13px] sm:w-4 md:w-full"
                            />
                          </span>
                        </p>
                      </button>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-textDarkBlue text-sm sm:text-lg font-semibold lg:text-4xl text-center">
                No result found
              </p>
            )}
          </div>

          {hasResults && (
            <div className="justify-center mt-8 hidden">
              <Pagination
                current={page}
                pageSize={pageSize}
                total={filteredBoxes.length}
                onChange={(page, pageSize) => {
                  setPage(page);
                  setPageSize(pageSize);
                  handlePaginationClick();
                }}
                showSizeChanger
                pageSizeOptions={["6", "12", "18"]}
              />
            </div>
          )}
        </section>
      </div>
      <Form />
      <Footer />
    </>
  );
}
