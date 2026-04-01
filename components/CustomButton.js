// components/CustomButton.js
import { useRouter } from "next/router";
import Arrowico from "../img/ph_arrow-up-bold.svg";
import Image from "next/image";

const CustomButton = ({ buttonName, redirectTo}) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(redirectTo);
  };

  return (
    <button
      className="cursor-pointer flex items-center text-[#415FF2] text-[16px] font-[400] hover:text-[#2c47d9] transition-colors duration-300 bg-[#fff] px-3 py-1 rounded-[50px] group shadow-md shadow-gray-700 hover:shadow-inset-new"
      onClick={handleClick}
    >
      {buttonName}
      <Image
        src={Arrowico}
        alt="TopBanner"
        className="ml-2 transition-transform duration-300 group-hover:rotate-45 border-[#415FF2] border-[1px] group-hover:border-0 rounded-[50px]"
      />
    </button>
  );
};

export default CustomButton;
