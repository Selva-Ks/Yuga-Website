import CustomButton from "./CustomButton";
const ConSection = () => {
  return (
    <>
      <section className="lg:w-[80%] m-auto lg:mb-[0px]">
        <div className="p-10 bg-grad lg:rounded-[12px] lg:shadow-[0px_5px_5px_4px_rgba(0,0,0,0.10)] lg:justify-between">
          <div className="pl-[2%]">
            <h2 className="text-center text-[#ffffff] text-[25px] md:text-[35px] font-semibold ">
              Ready to take your business to the next level?
            </h2>
          </div>
          <div className="pt-[20px] flex justify-center z-20">
            <CustomButton buttonName="Contact Us" redirectTo="/contact-us/" />
          </div>
        </div>
      </section>
    </>
  );
};

export default ConSection;
