import Image from "next/image";
import capgemini from "../public/icons/Capgemini.svg";
import digi from "../public/icons/Digi.svg";
import hsbc from "../public/icons/HSBC.svg";
import menu from "../public/icons/menu.svg";
import sodexo from "../public/icons/Sodexo.svg";
import changing from "../public/icons/X-changing.svg";
import neewee from "../public/icons/neewee.svg";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 6,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 6,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 5,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 3,
  },
};

export default function Slider() {
  return (
    <div className="logos overflow-hidden py-16 bg-white relative">
      {/* <div className="animation flex slide-track"> */}
      <Carousel
        infinite={true}
        autoPlay={true}
        responsive={responsive}
        autoPlaySpeed={700}
        customTransition="all 0.2"
        arrows={false}
      >
        <Image
          src={capgemini}
          alt="capgemini"
          className="slider-image mx-8 lg:mx-12"
        />
        <Image src={digi} alt="digi" className="slider-image mx-8 lg:mx-12" />
        <Image src={hsbc} alt="hsbc" className="slider-image mx-8 lg:mx-12" />
        <Image
          src={neewee}
          alt="neewee"
          className="slider-image mx-8 lg:mx-12"
        />
        <Image src={menu} alt="menu" className="slider-image mx-8 lg:mx-12" />
        <Image
          src={sodexo}
          alt="sodexo"
          className="slider-image mx-8 lg:mx-12"
        />
        <Image
          src={changing}
          alt="changing"
          className="slider-image mx-8 lg:mx-12"
        />
        {/* </div> */}
      </Carousel>
    </div>
  );
}
