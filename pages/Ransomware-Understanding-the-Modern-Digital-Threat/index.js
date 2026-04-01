import Image from "next/image";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Form from "@/components/Form";
import Link from "next/link";
import Head from "next/head";
import RecentBlogs from "@/components/RecentBlogs";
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
        <title> Ransomware: Understanding the Modern Digital Threat</title>
        <meta
          name="description"
          content="Understanding the modern threat in simple terms, highlighting its impact and essential measures for prevention and mitigation strategies."
        />
        <meta
          name="keywords"
          content="Computer Security, Cyber Defense, Cyber Threats, Cybercrime, Cybersecurity, Cybersecurity Awareness, Cybersecurity Best Practices, Cybersecurity Solutions, Cybersecurity Strategies, Cybersecurity Threats, Cybersecurity Tips, Data Breach, Data Encryption, Data Protection, Data Security, Digital Security, Information Security, IT Security, IT Security Threats, Malware, Network Security, Online Security, Online Threats, Ransomware, Ransomware Detection, Ransomware Protection, Security Breaches, Security Threats."
        />
        <link rel="icon" href="/title.png" type="image/png" />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Ransomware: Understanding the Modern Digital Threat"
        />
        <meta
          name="twitter:description"
          content=" In the first part of this blog series, we explored the critical role of VAPT in strengthening your organization's defenses against cyberattacks...."
        />
        <meta
          name="twitter:image"
          content="
          https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/pirai_ram_ware_bnr.jpg"
        />
        {/* Facebook Meta Tags */}
        <meta
          property="og:title"
          content="Ransomware: Understanding the Modern Digital Threat"
        />
        <meta
          property="og:description"
          content="A message on your screen demands a payment for the key to unlock your data. This is ransomware in action.."
        />
        <meta
          property="og:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/pirai_ram_ware_bnr.jpg"
        />
        <meta property="og:type" content="website" />

        <meta
          property="og:title"
          content="Ransomware: Understanding the Modern Digital Threat"
        />
        <meta
          property="og:description"
          content="A message on your screen demands a payment for the key to unlock your data. This is ransomware in action.."
        />
        <meta
          property="og:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/pirai_ram_ware_stps.gif"
        />
        <meta property="og:type" content="website" />
        <link
          rel="canonical"
          href="https://www.piraiyuga.com/Ransomware-Understanding-the-Modern-Digital-Threat/"
        />
      </Head>
      <Header />
      <ScrollProgressBar />
      <div className=" astra-img mx-auto max-lg:w-auto w-[90%] lg:w-full xl:w-[100%]">
        {/* ----------------------------Header Section ------ */}
        <section className="lg:mt-[60px] bg-[#fcf9f9]">
          <div className="w-[100%] ">
            <div className="text-center  blk-ci-bg-3 relative">
              <h4 className="font-semibold lg:text-4xl lg:mb-3 text-xs sm:text-lg  my-1 absolute bottom-6 left-6 text-[#ffffff] drop-shadow-md"></h4>
            </div>
            <div className="w-full blog-sty">
              <div className="w-[80%] md:w-[90%] m-auto  lg:mb-5">
                {/* <h6 className=" text-[#857A36] text-lg sm:text-base lg:text-2xl">
                  Cybersecurity{" "}
                  <span className="text-5xl text-[#5C91E1]">.</span> May 2024
                </h6> */}
                <h1 className=" text-5xl text-[#031555] leading-tight  max-md:text-4xl  font-bold mt-5">
                  Ransomware: Understanding the Modern Digital Threat
                </h1>
                {/* <div className="flex justify-end items-center w-[100%] md:w-[50%] ml-auto">
                  <h2 className="pr-3  text-sm  font-medium">
                    Share this Article
                  </h2>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                      "https://blog.piraiinfo.com/Ransomware-Understanding-the-Modern-Digital-Threat"
                    )}`}
                    passHref
                    target="_blank"
                  >
                    <Image
                      src={imgUrl_1 + "twitterlogo.svg"}
                      width={24}
                      height={24}
                      alt="twitterlogo"
                      className="w-[100%] p-[10%]  rounded-[50%] bg-[#657786]"
                    />
                  </Link>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      "https://blog.piraiinfo.com/Ransomware-Understanding-the-Modern-Digital-Threat"
                    )}`}
                    target="_blank"
                    passHref
                  >
                    <Image
                      src={imgUrl_1 + "facebooklogo.svg"}
                      width={24}
                      height={24}
                      alt="facebooklogo"
                      className="w-[100%] p-[10%]  rounded-[50%] bg-[#1877F2]"
                    />
                  </Link>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      "https://blog.piraiinfo.com/ Ransomware-Understanding-the-Modern-Digital-Threat"
                    )}`}
                    target="_blank"
                    passHref
                  >
                    <Image
                      src={imgUrl_1 + "linkedinlogo.svg"}
                      width={24}
                      height={24}
                      alt="linkedinlogo"
                      className="w-[100%] p-[10%]  rounded-[50%] bg-[#0A66C2]"
                    />
                  </Link>
                  <Link
                    className="mr-2 w-[10%] md:w-[6%]"
                    href={`https://www.youtube.com/@piraiinfotech3807/?url=${encodeURIComponent(
                    "https://blog.piraiinfo.com/Ransomware-Understanding-the-Modern-Digital-Threat"
                      )}`}
                    target="_blank"
                    passHref
                  >
                    <Image
                      src={imgUrl_1 + "pirai-yt-icon.svg"}
                      width={24}
                      height={24}
                      alt="redditlogo"
                      className="w-[100%] p-[10%]  rounded-[50%] bg-[#C13584]"
                    />
                  </Link> 
                </div> */}
              </div>
              <div className="sm:flex w-[100%] m-auto">
                <div className="list-none  w-[28%] pl-[5%] max-lg:hidden">
                  <ul className=" sticky top-[140px]  cursor-pointer">
                    <li className="sm:text-lg mt-5  font-semibold">CONTENTS</li>
                    <li className="mt-5">
                      <ScrollLink
                        activeClass="text-[#b10e1fbd] border-l-[10px] pl-[10px] mt-5"
                        to="blg-sec-1"
                        spy={true}
                        smooth={true}
                        offset={-120}
                        duration={200}
                      >
                        How Does it Work?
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
                        How to Spot a Ransomware Threat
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
                        The Best Defense is a Good Offense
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
                        A Case Study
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
                        Stay Safe Out There!
                      </ScrollLink>
                    </li>
                  </ul>
                </div>
                {/* -----------------content section-------------- */}
                <div className="blog-text-p pl-[5%] pr-[5%] lg:w-[95%] w-[100%] page-section">
                  <h6>Ransomware: A Real-Life Digital Nightmare</h6>
                  <p>
                    Ransomware might sound like a plot from a thriller, but
                    it&apos;s a very real and growing threat in the digital
                    world. Imagine waking up to find that all your critical
                    files—family photos, work documents, and personal
                    records—are suddenly locked away, inaccessible. A message on
                    your screen demands a payment for the &quot;key&quot; to
                    unlock your data. This is ransomware in action.
                  </p>
                  <div className="blg-sec-1">
                    <h6>How Does Ransomware Work?</h6>
                    <p>
                      Ransomware operates like a digital kidnapper. It
                      infiltrates your computer through deceptive emails or
                      infected websites. Once inside, it swiftly encrypts your
                      files, turning them into unreadable gibberish. Without the
                      decryption key, provided only if you pay the ransom, your
                      files are as good as lost.
                    </p>
                    <h5 className="mt-2 font-medium text-lg">
                      Types of Ransomware:
                    </h5>
                    <ul className="mt-2">
                      <li className="mt-2">
                        <sapn className="font-medium lg:text-lg mr-1 md:mt-5">
                          Encryptors:
                        </sapn>
                        These are the most common type, encrypting your files
                        with strong encryption algorithms. You can&apos;t access
                        your data without the decryption key.
                      </li>
                      <li className="mt-2">
                        <sapn className="font-medium lg:text-lg mr-1  md:mt-5">
                          Screen Lockers:
                        </sapn>
                        These block access to your system entirely, displaying a
                        ransom note that claims your computer is encrypted,
                        though in reality, they might not encrypt your files at
                        all.
                      </li>
                    </ul>
                  </div>
                  <div className="blg-sec-2">
                    <h6>Spotting a Ransomware Attack</h6>
                    <sapn className="font-medium text-lg">
                      Being aware of the signs of a ransomware attack is
                      crucial:
                    </sapn>
                    <ul>
                      <li className="mt-3">
                        <span className="font-medium lg:text-lg mr-1 md:mt-5">
                          Unusual File Extensions:
                        </span>
                        Ransomware often changes the file extensions of your
                        data. If you notice strange extensions on your files, it
                        could be a sign of an infection.
                      </li>
                      <li className="mt-3">
                        <span className="font-medium lg:text-lg mr-1  md:mt-5">
                          Mass File Renaming:
                        </span>
                        Ransomware typically renames and encrypts files in large
                        batches. A sudden surge of renamed files is a major red
                        flag.
                      </li>
                      <li className="mt-3">
                        <span className="font-medium lg:text-lg mr-1  md:mt-5">
                          Network or Internet Issues:
                        </span>
                        Some ransomware variants may disrupt your internet
                        connection to prevent you from seeking help or
                        downloading recovery tools.
                      </li>
                    </ul>
                  </div>
                  <div className="blg-sec-3">
                    <h6>Defending Against Ransomware</h6>
                    <span className="font-medium text-lg mt-2">
                      You can protect yourself with these proactive measures:
                    </span>
                    <Image
                      src="https://pirai-web.s3.ap-south-1.amazonaws.com/blogs/pirai_ram_ware_stps.gif"
                      alt="pirai_ram_ware_stps"
                      width={10}
                      height={10}
                      className=" w-full lg:w-[80%] m-auto mt-2 mb-3 rounded-md"
                    />
                    <ul>
                      <li className="mt-2">
                        <span className="font-medium lg:text-lg mr-1  md:mt-5">
                          Regular Backups:
                        </span>
                        Regularly back up your data to an external drive or
                        cloud storage. If ransomware strikes, you can restore
                        your files without paying the ransom.
                      </li>
                      <li className="mt-2">
                        <span className="font-medium lg:text-lg mr-1  md:mt-5">
                          Keep Software Updated:
                        </span>
                        Ensure your operating system, web browsers, and
                        antivirus programs are up to date. Security patches fix
                        vulnerabilities that ransomware exploits.
                      </li>
                      <li className="mt-2">
                        <span className="font-medium lg:text-lg mr-1  md:mt-5">
                          Use Antivirus and Firewalls:
                        </span>
                        Antivirus software scans for malicious threats, while
                        firewalls filter out suspicious traffic, providing a
                        critical line of defense.
                      </li>
                      <li className="mt-2">
                        <span className="font-medium lg:text-lg mr-1  md:mt-5">
                          Network Segmentation:
                        </span>
                        For businesses, segmenting networks can limit the spread
                        of ransomware, containing it before it wreaks widespread
                        havoc.
                      </li>
                      <li className="mt-2">
                        <span className="font-medium lg:text-lg mr-1  md:mt-5">
                          Application Whitelisting:
                        </span>
                        This strategy ensures that only trusted applications can
                        run on your system, reducing the risk of inadvertently
                        downloading ransomware.
                      </li>
                    </ul>
                  </div>
                  <div className="blg-sec-4">
                    <h6>Real-World Ransomware: A Case Study</h6>
                    <p>
                      Consider the case where a ransomware attack hit 100,000
                      computers in China. The attack demanded a small ransom of
                      just $16 and targeted widely-used online platforms.
                      Fortunately, authorities apprehended the attacker,
                      underscoring the importance of strong cybersecurity
                      practices like regularly updating passwords.
                    </p>
                  </div>
                  <div className="mt-5  blg-sec-5">
                    <h6>Stay Vigilant and Safe!</h6>
                    <p>
                      By staying informed and adopting these protective
                      measures, you can greatly reduce your risk of falling
                      victim to ransomware. And if you suspect an attack, don’t
                      panic—seek help from cybersecurity professionals who can
                      guide you through the recovery process and restore your
                      peace of mind.
                    </p>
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
