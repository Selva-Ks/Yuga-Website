import Header from "@/components/Header";
import Head from "next/head";
import Image from "next/image";
import organicprofile1 from "../../public/profile_experience/Company_profile_1.png";
import organicprofile2 from "../../public/profile_experience/Company_profile_2.jpg";
import organicprofile3 from "../../public/profile_experience/Company_profile_3.jpg";
import organicprofile4 from "../../public/profile_experience/Company_profile_4.jpg";
import organicprofile5 from "../../public/profile_experience/Company_profile_5.jpg";
import organicprofile6 from "../../public/profile_experience/Company_profile_6.jpg";
import organicprofile7 from "../../public/profile_experience/Company_profile_7.jpg";
import organicprofile8 from "../../public/profile_experience/Company_profile_8.jpg";
import organicprofile16 from "../../public/profile_experience/Company_profile_16.jpg";
import organicprofile17 from "../../public/profile_experience/Company_profile_17.jpg";
import organicprofile18 from "../../public/profile_experience/Company_profile_18.jpg";
import organicprofile19 from "../../public/profile_experience/Company_profile_19.jpg";
import organicprofile20 from "../../public/profile_experience/Company_profile_20.jpg";
import organicprofile21 from "../../public/profile_experience/Company_profile_21.jpg";
import organicprofile22 from "../../public/profile_experience/Company_profile_22.jpg";
import organicprofile23 from "../../public/profile_experience/Company_profile_23.jpg";
import organicprofile24 from "../../public/profile_experience/Company_profile_24.jpg";
import organicprofile25 from "../../public/profile_experience/Company_profile_25.jpg";
import organicprofile26 from "../../public/profile_experience/Company_profile_26.jpg";
import organicprofile27 from "../../public/profile_experience/Company_profile_27.jpg";

export default function Profile() {
  const downloadPDF = () => {
    const link = document.createElement("a");
    link.href = "/CompanyProfileandExperience-PiraiYugav2_0.pdf";
    link.download = "CompanyProfileandExperience-PiraiYugav2_0.pdf";
    link.click();
  };

  return (
    <>
      <Head>
        <title>Pitch Deck | Pirai Yuga</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Explore our comprehensive IT service solutions including AI/ML, Data Analytics, DevOps, Cloud Enablement, App Modernization, Digital Transformation, and Product Development. Discover how our innovative solutions can drive your business forward."
        />
        <meta
          name="keywords"
          content="Pitch Deck,IT services, AI solutions, machine learning, data analytics, DevOps services, cloud enablement, app modernization, digital transformation, product development, technology solutions, IT consulting"
        />
        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pitch Deck | Pirai Yuga"/>
        <meta
          name="twitter:description"
          content="Explore our comprehensive IT service solutions including AI/ML, Data Analytics, DevOps, Cloud Enablement, App Modernization, Digital Transformation, and Product Development. Discover how our innovative solutions can drive your business forward."
        />
        <meta
          name="twitter:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/website/Piraiyuga_bnr_pitchdeck.jpg"
        />
        {/* Facebook Meta Tags */}
        <meta property="og:title" content="Pitch Deck | Pirai Yuga"/>
        <meta
          property="og:description"
          content="Explore our comprehensive IT service solutions including AI/ML, Data Analytics, DevOps, Cloud Enablement, App Modernization, Digital Transformation, and Product Development. Discover how our innovative solutions can drive your business forward."
        />
        <meta
          property="og:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/website/Piraiyuga_bnr_pitchdeck.jpg"
        />
        <meta property="og:type" content="website" />

        <meta property="og:title" content="Pitch Deck | Pirai Yuga"/>
        <meta
          property="og:description"
          content="Explore our comprehensive IT service solutions including AI/ML, Data Analytics, DevOps, Cloud Enablement, App Modernization, Digital Transformation, and Product Development. Discover how our innovative solutions can drive your business forward."
        />
        <meta
          property="og:image"
          content="https://pirai-web.s3.ap-south-1.amazonaws.com/website/Piraiyuga_bnr_pitchdeck.jpg"
        />
        <meta charSet="utf-8" />
        <link rel="icon" href="/title.png" type="image/png" />
        <link
          rel="canonical"
          href="https://www.piraiyuga.com/profile-experience/"
        />
      </Head>
      <Header />

      <div className="w-[100%] h-[100vh] md:pt-20">
        <Image
          src={organicprofile1}
          alt="organicprofile"
          width={10}
          height={10}
          className="w-full h-auto"
        />
        <Image
          src={organicprofile2}
          alt="organicprofile2"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile3}
          alt="organicprofile3"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile4}
          alt="organicprofile4"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile5}
          alt="organicprofile5"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile6}
          alt="organicprofile6"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile7}
          alt="organicprofile7"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile8}
          alt="organicprofile8"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile16}
          alt="organicprofile16"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile17}
          alt="organicprofile17"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile18}
          alt="organicprofile18"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile19}
          alt="organicprofile19"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile20}
          alt="organicprofile20"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile21}
          alt="organicprofile21"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile22}
          alt="organicprofile22"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile23}
          alt="organicprofile23"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile24}
          alt="organicprofile24"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile25}
          alt="organicprofile25"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile26}
          alt="organicprofile26"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
        <Image
          src={organicprofile27}
          alt="organicprofile27"
          width={10}
          height={10}
          className="w-full h-auto pt-2"
        />
      </div>

      <button
        onClick={downloadPDF}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "50px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          padding: "10px 20px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        title="Download PDF"
      >
        Download⬇️
      </button>

      {/* <Footer /> */}
    </>
  );
}
