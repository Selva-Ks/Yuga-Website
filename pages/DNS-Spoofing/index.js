import Image from "next/image";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Form from "@/components/Form";
import Link from "next/link";
import Head from "next/head";
import RecentBlogs from "../../components/RecentBlogs";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import contentData from "../../components/data/RecentBlogs.json";
import Callico from "../../img/pirai_call.svg";
import Piraimail from "../../img/pirai_mail.svg";
import group from "@/img/bg_separate.svg";
import { Link as ScrollLink } from "react-scroll";

export default function Blogs() {
  const imgUrl_1 = process.env.NEXT_PUBLIC_IMG_URL;
  const imgUrl = process.env.NEXT_PUBLIC_BLOG_URL;
  const router = useRouter();
  const currentURL = router.asPath.replace(/^\/+|\/+$/g, "");
  const [activeTab, setActivetab] = useState("");
  const [activeNavItem, setActiveNavItem] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".page-section");
      const scrollPosition = window.scrollY + 150;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < bottom) {
          setActiveNavItem(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const handleTabclick = (tabId) => {
    setActivetab(tabId);
  };

  return (
    <>
      <Head>
        <title>DNS Spoofing</title>
        <meta
          name="description"
          content="DNS Spoofing, also known as DNS Cache Poisoning, is a type of cyber attack where corrupt DNS data is introduced into the cache of a DNS resolver. This causes the DNS server to return an incorrect IP address, redirecting traffic to malicious websites without the user's knowledge.Attackers can intercept and manipulate the DNS responses, effectively redirecting users from legitimate websites to fraudulent ones."
        />
        <meta
          name="keywords"
          content="DNS Cache Poisoning,DNS Hijacking,DNS Redirection,Man-in-the-Middle Attack,Fake DNS Response,Cybersecurity,Network Security,Domain Name System,IP Address Manipulation,Phishing,Malware,Spoofed Websites,Cyber Attacks,Network Intrusion,DNS Resolver."
        />
        <link rel="icon" href="/title.png" type="image/png" />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="DNS Spoofing" />
        <meta
          name="twitter:description"
          content="DNS Spoofing is a type of attack in which the DNS records are altered to redirect the online traffic to a spoofed."
        />
        <meta
          name="twitter:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/dns-spoofing-blog-bnr.jpg"
        />
        {/* Facebook Meta Tags */}
        <meta property="og:title" content="DNS Spoofing" />
        <meta
          property="og:description"
          content="DNS Spoofing is a type of attack in which the DNS records are altered to redirect the online traffic to a spoofed."
        />
        <meta
          property="og:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/dns-spoofing-blog-bnr.jpg"
        />
        <meta property="og:type" content="website" />

        <meta property="og:title" content="DNS Spoofing" />
        <meta
          property="og:description"
          content="DNS Spoofing is a type of attack in which the DNS records are altered to redirect the online traffic to a spoofed."
        />
        <meta
          property="og:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/dns-spoofing-blog-bnr.jpg"
        />

        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://blog.piraiinfo.com/DNS-Spoofing/" />
      </Head>
      <Header />
      <ScrollProgressBar />
      <div className=" astra-img mx-auto">
        {/* ----------------------------Header Section ------ */}
        <section className="lg:mt-[60px] bg-[#FFF9F9]">
          <div className="w-[100%]">
            <div className="text-center   blk-ci-bg-4 relative">
              <h4 className="font-semibold lg:text-4xl  lg:mb-3 text-xs sm:text-lg  my-1 absolute bottom-6 left-6 text-[#ffffff] drop-shadow-md"></h4>
            </div>
            <div className="w-full blog-sty">
              <div className="w-[80%] max-xl:w-[90%] m-auto ">
                {/* <h6 className=" text-[#857A36] text-lg sm:text-base lg:text-2xl">
                  Security <span className="text-5xl text-[#b10e1fbd]">.</span>{" "}
                  Jul 2024
                </h6> */}
                <h1 className=" text-5xl text-[#031555] leading-tight max-lg:text-5xl max-md:text-4xl  font-bold mt-5">
                  Domain Name Server (DNS) Spoofing
                </h1>
                {/* <div className="flex justify-end items-center w-[100%] md:w-[55%] pt-[20px] ml-auto">
                  <h2 className="pr-3  text-sm  font-medium">
                    Share this Article
                  </h2>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                      "https://blog.piraiinfo.com/DNS-Spoofing"
                    )}`}
                    passHref
                    target="_blank"
                  >
                    <Image
                      src={imgUrl_1 + "twitterlogo.svg"}
                      width={24}
                      height={24}
                      alt="twitterlogo"
                      className="w-[100%] p-[20%]  rounded-[50%] bg-[#657786] "
                    />
                  </Link>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      "https://blog.piraiinfo.com/DNS-Spoofing"
                    )}`}
                    target="_blank"
                    passHref
                  >
                    <Image
                      src={imgUrl_1 + "facebooklogo.svg"}
                      width={24}
                      height={24}
                      alt="facebooklogo"
                      className="w-[100%] p-[20%]  rounded-[50%] bg-[#1877F2]"
                    />
                  </Link>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      "https://blog.piraiinfo.com/DNS-Spoofing"
                    )}`}
                    target="_blank"
                    passHref
                  >
                    <Image
                      src={imgUrl_1 + "linkedinlogo.svg"}
                      width={24}
                      height={24}
                      alt="linkedinlogo"
                      className="w-[100%] p-[20%]  rounded-[50%] bg-[#0A66C2]"
                    />
                  </Link>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://www.reddit.com/submit?url=${encodeURIComponent(
                    "https://blog.piraiinfo.com/DNS-Spoofing"
                      )}`}
                    target="_blank"
                    passHref
                  >
                    <Image
                      src={imgUrl_1 + "reddit.svg"}
                      width={24}
                      height={24}
                      alt="redditlogo"
                      className="w-[100%] p-[20%]  rounded-[50%] bg-[#C13584]"
                    />
                  </Link>
                </div> */}
              </div>
              <div className="sm:flex w-[100%] m-auto ">
                <div className="list-none  w-[28%] pl-[5%] max-lg:hidden">
                  <ul className=" sticky top-[140px]  cursor-pointer ">
                    <li className=" sm:text-lg mt-5  font-semibold">
                      CONTENTS
                    </li>
                    <li className="mt-5">
                      <ScrollLink
                        activeClass="text-[#b10e1fbd] border-l-[10px] pl-[10px] mt-5"
                        to="blg-sec-1"
                        spy={true}
                        smooth={true}
                        offset={-120}
                        duration={200}
                      >
                        What is DNS Spoofing
                      </ScrollLink>
                    </li>
                    <li className="mt-5">
                      <ScrollLink
                        activeClass="text-[#b10e1fbd] border-l-[10px] pl-[10px] mt-5"
                        to="blg-sec-2"
                        spy={true}
                        smooth={true}
                        offset={-120}
                        duration={200}
                      >
                        How Does DNS Spoofing Work
                      </ScrollLink>
                    </li>
                    <li className="mt-5">
                      <ScrollLink
                        activeClass="text-[#b10e1fbd] border-l-[10px] pl-[10px] mt-5"
                        to="blg-sec-3"
                        spy={true}
                        smooth={true}
                        offset={-120}
                        duration={200}
                      >
                        Three Methods of DNS Spoofing
                      </ScrollLink>
                    </li>
                    <li className="mt-5">
                      <ScrollLink
                        activeClass="text-[#b10e1fbd] border-l-[10px] pl-[10px] mt-5"
                        to="blg-sec-4"
                        spy={true}
                        smooth={true}
                        offset={-120}
                        duration={200}
                      >
                        Risks of DNS Spoofing
                      </ScrollLink>
                    </li>
                    <li className="mt-5">
                      <ScrollLink
                        activeClass="text-[#b10e1fbd] border-l-[10px] pl-[10px] mt-5"
                        to="blg-sec-5"
                        spy={true}
                        smooth={true}
                        offset={-120}
                        duration={200}
                      >
                        Prevention DNS Spoofing
                      </ScrollLink>
                    </li>
                  </ul>
                </div>
                {/* -----------------content section-------------- */}
                <div className=" blog-text-p pl-[5%] pr-[5%] mt-5 w-[95%] page-section">
                  <div className="blg-sec-1">
                    <h6>What is DNS Spoofing </h6>
                    <p>
                      Domain Name System (DNS) Spoofing, also known as DNS cache
                      poisoning, is a cyber attack where DNS records are
                      manipulated to reroute internet traffic to fake websites
                      that mimic the intended destination. These spoofed sites
                      are crafted by attackers to steal sensitive information
                      such as login credentials or financial details, depending
                      on the nature of the attack.
                      <p>
                        In addition to data theft, these malicious websites can
                        also inject viruses, worms, or other types of malware
                        into the victim&apos;s device. Many users may not
                        realize they&apos;ve been misled, mistakenly believing
                        that the legitimate website they intended to visit has
                        been compromised.
                      </p>
                      <p>
                        DNS spoofing works by intercepting and altering DNS
                        responses, tricking the DNS resolver into storing
                        incorrect IP addresses. The attacker exploits
                        vulnerabilities in DNS servers or network routers to
                        inject false records into the DNS cache.
                      </p>
                      <p>
                        When a user attempts to visit a legitimate site, their
                        device checks the DNS cache for the corresponding IP
                        address. If the cache has been compromised, it provides
                        the user with the attacker&apos;s IP address, leading
                        them to a malicious site instead of the genuine one.
                      </p>
                    </p>
                  </div>
                  <div className="blg-sec-2">
                    <h6>How Does DNS Spoofing Work</h6>
                    <p>
                      DNS resolvers are designed to store responses to IP
                      address queries temporarily. This caching process allows
                      them to respond to future queries more quickly, without
                      needing to contact multiple servers involved in the
                      typical DNS resolution process.
                    </p>
                    <p>
                      The cached information is retained until it reaches its
                      time to live (TTL), which can range from 60 seconds to 24
                      hours. A DNS spoofing attack takes advantage of this
                      caching mechanism by inserting fake server destinations
                      into the cache, rerouting the domain&apos;s traffic to a
                      harmful site.
                    </p>
                    <p>
                      DNS cache poisoning is a specific form of DNS spoofing
                      that targets the user’s local DNS cache. Attackers inject
                      a fraudulent DNS entry into the cache so that when a user
                      attempts to visit a particular site, the DNS resolves to
                      the malicious path stored in the cache.
                    </p>
                    <p>
                      Even if the original problem is fixed on the server side,
                      the poisoned cache may continue to redirect users to the
                      fraudulent website until the cache expires or is manually
                      cleared.
                    </p>
                    <Image
                      src="https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/dns-spoofing-blog-pirai-r1.svg"
                      alt="Dns Spoofing"
                      width={10}
                      height={10}
                      className=" w-full lg:w-[60%] m-auto mb-3 mt-3 rounded-md"
                    />
                  </div>
                  <div className="blg-sec-3 list-pg mt-5">
                    <div>
                      <h6>Three Methods of DNS Spoofing</h6>
                      <h5 className="text-lg font-normal text-[black]">
                        DNS spoofing can be executed in various ways, but three
                        prevalent methods include:
                      </h5>
                      <h4 className="text-lg font-medium">
                        Man-in-the-middle duping
                      </h4>
                      <ul className="">
                        <li className="mt-3">
                          In this approach, the attacker positions themselves
                          between your browser and the DNS server, using a tool
                          to simultaneously corrupt both. By doing so, the
                          attacker can redirect your browser to a malicious
                          website hosted on their local server, instead of the
                          legitimate destination.
                        </li>
                      </ul>
                      <h4 className="text-lg font-medium">
                        DNS cache poisoning by spam
                      </h4>
                      <ul>
                        <li>
                          Attackers often embed malicious URLs within spam
                          emails or banner ads on dubious websites. When a user
                          clicks on one of these compromised URLs, their
                          computer becomes infected with malware. This infection
                          alters the device’s DNS cache, causing it to redirect
                          the user to fake websites that closely mimic the
                          legitimate ones.
                        </li>
                      </ul>
                      <h4 className="text-lg font-medium">DNS server hijack</h4>
                      <ul>
                        <li>
                          In a DNS server hijack, the attacker reconfigures a
                          DNS server to redirect traffic to a spoofed domain.
                          This method targets the DNS server itself, ensuring
                          that any traffic routed through it is redirected to
                          the attacker’s malicious site.
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="blg-sec-4 list-pg">
                    <h6>Risks of DNS Spoofing </h6>
                    <h4 className="text-lg font-normal text-[black]">
                      DNS spoofing and cache poisoning present several serious
                      risks:
                    </h4>
                    <ul>
                      <li className="mt-3 ml-3">
                        <span className="text-lg font-medium text-[black]">
                          Censorship and DDoS Attacks:{" "}
                        </span>
                        DNS spoofing is often used to censor internet access,
                        leading to Denial-of-Service (DDoS) attacks on web
                        servers or redirects to malicious sites.
                      </li>
                      <li className="mt-3 ml-3">
                        <span className="text-lg font-medium text-[black]">
                          Data Loss:{" "}
                        </span>
                        By redirecting users to phishing websites, DNS spoofing
                        can result in significant data theft, as sensitive
                        information is captured by the spoofed site.
                      </li>
                      <li className="mt-3 ml-3">
                        <span className="text-lg font-medium text-[black]">
                          Halted Security Updates:{" "}
                        </span>
                        Spoofed websites may prevent legitimate security updates
                        from being applied, leaving systems vulnerable to
                        further attacks.
                      </li>
                      <li className="mt-3 ml-3">
                        <span className="text-lg font-medium text-[black]">
                          Malware Infection:{" "}
                        </span>
                        Spoofed sites can distribute a variety of malware,
                        compromising not only individual systems but also the
                        entire DNS infrastructure.
                      </li>
                      <li className="mt-3 ml-3">
                        <span className="text-lg font-medium text-[black]">
                          Difficult Recovery:{" "}
                        </span>
                        Once a system has been compromised by DNS cache
                        poisoning, it can be challenging to remove all traces,
                        as the system may continue to redirect to the spoofed
                        site even after attempts to clean the server.
                      </li>
                    </ul>
                  </div>
                  <div className="blg-sec-5 list-pg">
                    <h6>Prevention DNS Spoofing</h6>
                    <h5 className="text-lg font-normal text-[black]">
                      To protect against DNS spoofing and cache poisoning, it’s
                      essential to implement strong security measures:
                    </h5>
                    <ul>
                      <li className="pt-3">
                        <span className="text-lg font-medium text-[black]">
                          Detection Tools:{" "}
                        </span>
                        Utilize spoofing detection programs, such as ARP
                        spoofing tools, to verify the authenticity of data.
                      </li>
                      <li className="pt-3">
                        <span className="text-lg font-medium text-[black]">
                          DNSSEC Implementation:{" "}
                        </span>
                        The Domain Name System Security Extension (DNSSEC)
                        ensures that DNS responses are authentic and have not
                        been tampered with.
                      </li>
                      <li className="pt-3">
                        <span className="text-lg font-medium text-[black]">
                          End-to-End Encryption:{" "}
                        </span>
                        Encrypting data involved in DNS requests and responses
                        can prevent attackers from forging the security
                        certificates needed to impersonate legitimate websites.
                      </li>
                      <li className="pt-3">
                        <span className="text-lg font-medium text-[black]">
                          Vigilance with URLs:{" "}
                        </span>
                        Always be cautious when clicking on links received
                        through email, text, or social media, especially if they
                        are unfamiliar or unsolicited.
                      </li>
                      <li className="pt-3">
                        <span className="text-lg font-medium text-[black]">
                          Use of VPN:{" "}
                        </span>
                        A Virtual Private Network (VPN) provides an encrypted
                        tunnel for web traffic, helping to protect against DNS
                        spoofing and other forms of data interception.
                      </li>
                      <li className="pt-3">
                        <span className="text-lg font-medium text-[black]">
                          Regular DNS Cache Flushing:{" "}
                        </span>
                        Periodically clearing your DNS cache can help eliminate
                        any corrupted entries, reducing the risk of being
                        redirected to a spoofed site.
                      </li>
                      <li className="pt-3">
                        <span className="text-lg font-medium text-[black]">
                          Routine Malware Scans:{" "}
                        </span>
                        Regularly scanning your system for malware can help
                        identify and remove any infections that may have been
                        delivered through spoofed websites.
                      </li>
                    </ul>
                  </div>
                  {/* <div className="lg:flex items-center bg-[#ffebe9] mt-5 p-[2%]">
                    <Image
                      src={imgUrl + "Pirai_consult_img_1.png"}
                      alt="Pirai Infotech at the Forefront: AI in Action for Transportation"
                      width={10}
                      height={10}
                      className="w-[40%] lg:w-[30%] m-auto mt-2 rounded-md"
                    />
                    <div className="">
                      <div className="pl-[2%]">
                        <h6>Ready to take your business to the next level?</h6>
                        {""}
                        <p>Contact us today for a free consultation</p>
                      </div>
                      <div className="sm:flex items-center">
                        <div className="flex items-center">
                          <Image
                            src={Callico}
                            width={10}
                            height={10}
                            alt="Divider Image"
                            className="w-[7%] sm:w-[100%] m-2 mt-7 "
                          />
                          <h6>+91&nbsp;8015148627</h6>
                        </div>
                        <div className="flex items-center sm:ml-3">
                          <Image
                            src={Piraimail}
                            width={10}
                            height={10}
                            alt="Divider Image"
                            className="w-[7%] lg:w-[100%] m-2 mt-7 "
                          />
                          <h6 className="text-sm">
                            <a href="mailto:connect@piraiinfo.com">
                              connect@piraiinfo.com
                            </a>
                          </h6>
                        </div>
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="text-[#FFCBC7] mt-5">
        <Image
          className="w-[100%]"
          src={group}
          width={1000}
          height={500}
          alt="Picture of the author"
        />
      </div>
      <RecentBlogs contentData={contentData} currentURL={currentURL} />
      <Form />
      <Footer />
    </>
  );
}
