import React, { useState, useEffect } from "react";
import Image from "next/image";
import Success from "../public/icons/check.svg";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/bootstrap.css";
import telephone from "../img/telephone.png";
import profile from "../public/icons/Profile.svg";
import email from "../public/icons/Message-mail.svg";
import Arrowico from "../img/ph_arrow-up-bold.svg";
import PiraiLogo from "../img/pirailogo.svg";
import YugaLogo from "../img/yugalogo.svg";

export default function Form() {
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [preferredCountry, setPreferredCountry] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((response) => response.json())
      .then((data) => {
        const countryCode = data.country_code.toLowerCase();

        setPreferredCountry(countryCode);
      })
      .catch((error) => {
        console.error("Error fetching geolocation data:", error);
      });
  }, []);
  const [formData, setFormData] = useState({
    Firstname: "",
    Lastname: "",
    Email: "",
    Phoneno: "",
    Textarea: "",
  });
  const initialState = {
    firstname: "",
    lastname: "",
    email: "",
    emailError: "",
    phoneno: "",
    phoneNumberError: "",
    textarea: "",
    selectedSubject: "",
    showErrorPopup: false,
  };

  const handleInputChange = (e, fieldName) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setFormState((prevState) => ({
      ...prevState,
      [fieldName]: value,
    }));
  };

  const [formState, setFormState] = useState(initialState);

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formState.email)) {
      setFormState((prevState) => ({
        ...prevState,
        emailError: "Please enter a valid email address",
      }));
      return false;
    }
    setFormState((prevState) => ({
      ...prevState,
      emailError: "",
    }));
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const phoneNumber = `+${phone}`;
    const data = {
      Firstname: formState.firstname,
      Lastname: formState.lastname,
      Emailid: formState.email,
      PhoneNumber: phoneNumber,
      TextArea: formState.textarea,
      Subject: formState.selectedSubject,
    };

    try {
      const response = await fetch("https://sheetdb.io/api/v1/x1ygu64tb5s79", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setPhone("+91");
        console.log("Form submitted successfully!");
        setFormState(initialState);
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
        }, 2000);
      } else {
        console.error("Error submitting form");
        setFormState((prevState) => ({
          ...prevState,
          showErrorPopup: true,
        }));
        setTimeout(() => {
          setFormState((prevState) => ({
            ...prevState,
            showErrorPopup: false,
          }));
        }, 2000);
      }
    } catch (error) {
      console.error("Error submitting form", error);
      setFormState((prevState) => ({
        ...prevState,
        showErrorPopup: true,
      }));
      setTimeout(() => {
        setFormState((prevState) => ({
          ...prevState,
          showErrorPopup: false,
        }));
      }, 2000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="m-auto w-[80%] lg:pt-20 ">
      <div className="lg:bg-textprimarywhite lg:rounded-[12px] lg:shadow-[0px_5px_5px_4px_rgba(0,0,0,0.10)] lg:justify-between lg:flex lg:w-[100%]">
        <div className="lg:w-[50%] lg:p-20 pb-5 md:pb-0">
          <h3 className=" text-gradient text-[28px] md:text-[40px]  font-semibold leading-[60px] text-left">
            Get in touch
          </h3>
          <p className=" text-[#B1A8AB] text-[18px] font-normal leading-[27px] text-left">
            24/7 we will answer your questions and problems
          </p>
          <div className="m-auto text-gradient w-[80%] pt-3">
            <a href="mailto:connect@piraiyuga.com">sales@piraiyuga.com</a>
          </div>
          <div className="flex  items-center pt-2">
            <Image
              src={telephone}
              alt="contact"
              className="sm:w-[40%] w-[40%] "
            />
            <div className=" text-gradient  text-center text-[20px] font-medium">
              <p> +971 58 1001 271 </p>
              <p>+971 58 1001 272 </p>
              <p>052 1952 532</p>
            </div>
          </div>

          <div className="sm:flex items-center pt-2 pb-2">
            
              <Image
                src={YugaLogo}
                alt="YugaLogo"
                className="lg:w-[40%] w-[30%] m-auto pr-5"
              />
            
            <div >
            <h4 className="text-textBlack">
                YUGA ERP Computer Software Consultancy LLC
              </h4>
              <p className="pt-2 text-[#B1A8AB]">
                Computer Software Consultancy LLC(S.P), 302 Horizon Tower D, Al
                Rashidiya1 <br></br>Ajman, UAE
              </p>
              <p className=" text-[#B1A8AB] pt-2">
                YUGA Accounting & Tax Consultancy, Dubai, PO Box 410949,UAE
              </p>
            </div>
          </div>

          
          
          <div className="sm:flex items-center pt-2">
            
              <Image
              src={PiraiLogo}
              alt="PiraiLogo"
              className="w-[30%] lg:w-[40%] m-auto pr-5"
            />
            
            <div>
              <h4 className="text-textBlack">Pirai Infotech Limited </h4>
            <p className=" text-[#B1A8AB]">
              88, Win Aranya Hi-Tech City, <br />
              Kovilpalayam,
            </p>
            <p className="text-[#B1A8AB]">Kinathukidavu,</p>
            <p className=" text-[#B1A8AB]">
              Coimbatore – 642110,
              <br />
              Tamil Nadu
            </p></div>
            
          </div>
        </div>
        <form onSubmit={handleSubmit} className="lg:w-[50%] ">
          <div className="rounded-b-[10px] border-textWhite lg:border-textDarkBlue border-2 md:p-10 sm:pl-36 lg:p-0 lg:m-0 lg:border-none lg:rounded-none">
            <div className="lg:mt-20 lg:ml-4">
              <div className="">
                <label className="text-[14px] font-normal  text-[#B7A2D6] leading-[21px] text-left">
                  Full Name
                </label>
                <div className="flex items-center pro-bg w-[90%]">
                  <Image
                    src={profile}
                    width={30}
                    height={30}
                    alt="profile"
                    className="w-[5%] m-auto"
                  />
                  <input
                    type="text"
                    id="Firstname"
                    name="Firstname"
                    autoComplete="off"
                    className="border-[1px] input-bg rounded-[15px] pl-2 w-[90%] py-[10px] text-[#333]"
                    placeholder="UserName"
                    required
                    onChange={(e) => handleInputChange(e, "firstname")}
                    value={formState.firstname}
                  />
                </div>
              </div>
            </div>

            <div className="pt-5 lg:ml-4">
              <label className="text-[14px] font-normal text-[#B7A2D6] leading-[21px] text-left">
                Email address
              </label>
              <div className="">
                <div className="flex pro-bg w-[90%]">
                  <Image src={email} alt="email" className="w-[5%] m-auto" />
                  <input
                    type="Email"
                    id="Email"
                    name="Email"
                    autoComplete="off"
                    placeholder="Email address"
                    className={` border-[1px] input-bg  rounded-[15px] pl-2 w-[90%] py-[10px] text-[#333]
                     border-[#8D8D8D] `}
                    required
                    onChange={(e) => handleInputChange(e, "email")}
                    value={formState.email}
                  />
                </div>

                {formState.emailError && (
                  <p className="text-red-500 text-xs mt-1">
                    {formState.emailError}
                  </p>
                )}
              </div>
              <div className="pt-5 ph-bx">
                <label className="text-[14px] font-normal text-[#b9a3da] leading-[21px] text-left">
                  Phone Number
                </label>
                <PhoneInput
                  country={preferredCountry}
                  enableSearch={true}
                  countryCodeEditable={false}
                  value={phone}
                  className=" pl-2 w-[90%] "
                  onChange={(phone) => setPhone(phone)}
                />
              </div>
              <div className="pt-5">
                <label className="text-[14px] font-normal text-[#b9a3da] leading-[21px] text-left">
                  Subject
                </label>

                <div className="flex justify-around mt-3">
                  <div className="flex items-center mb-4">
                    <input
                      name="toclick"
                      type="radio"
                      className="sm:w-4 sm:h-4 text-[#011C2A]"
                      value="generalInquiry"
                      checked={formState.selectedSubject === "generalInquiry"}
                      onChange={() =>
                        setFormState((prevState) => ({
                          ...prevState,
                          selectedSubject: "generalInquiry",
                        }))
                      }
                    />
                    <label
                      htmlFor="default-radio-1"
                      className="ml-[8px] text-[12px] lg:text-[16px] text-[#B7A2D6] font-medium lg:font-normal"
                    >
                      General Inquiry
                    </label>
                  </div>

                  <div className="flex items-center mb-4 lg:ml-2 sm:ml-5">
                    <input
                      name="toclick"
                      type="radio"
                      className="sm:w-4 sm:h-4 text-[#011C2A]"
                      value="SalesInquiry"
                      checked={formState.selectedSubject === "SalesInquiry"}
                      onChange={() =>
                        setFormState((prevState) => ({
                          ...prevState,
                          selectedSubject: "SalesInquiry",
                        }))
                      }
                    />
                    <label
                      htmlFor="default-radio-1"
                      className="focus:ring-blue-500 ml-[8px] text-[12px] text-[#B7A2D6] lg:text-[16px] font-medium lg:font-normal"
                    >
                      Sales Inquiry
                    </label>
                  </div>
                </div>
              </div>
              <div className="mt-5 ">
                <div className="pb-3">
                  <label className="text-[14px] font-normal  text-[#B7A2D6] leading-[21px] text-left">
                    Message
                  </label>
                </div>
                <textarea
                  name="Textarea"
                  autoComplete="off"
                  id="Textarea"
                  // placeholder="Enter your Message"
                  className="md:w-[430px] w-[300px] sm:w-[330px] border-[1px]  border-[#b9b7b7] py-[5%] px-[20%]"
                  onChange={(e) => handleInputChange(e, "textarea")}
                  value={formState.textarea}
                ></textarea>
              </div>
            </div>

            {isLoading && (
              // Loader
              <div className="loader"></div>
            )}
            <div className=" ">
              <div className="pt-10 pb-10">
                <button
                  className="cursor-pointer flex items-center text-[#415FF2] text-[16px] font-[400] hover:text-[#2c47d9] transition-colors duration-300 bg-[#fff] px-3 py-1 rounded-[50px] group shadow-md shadow-gray-700 hover:shadow-inset-new"
                  disabled={isLoading}
                  type="submit"
                >
                  Send Message
                  <Image
                    src={Arrowico}
                    alt="TopBanner"
                    className="ml-2 transition-transform duration-300 group-hover:rotate-45 border-[#415FF2] border-[1px] group-hover:border-0 rounded-[50px]"
                  />
                </button>
              </div>
              {showPopup && (
                <div className="w-full h-screen bg-[rgba(0,0,0,.3)] fixed left-0 top-0 z-50 flex justify-center items-center">
                  <div className=" bg-[#fff] p-8 rounded-md text-[15px] flex justify-center items-center w-[40%]">
                    <Image
                      src={Success}
                      alt="Success Image"
                      className="w-[30px] h-[30px] mr-5 "
                    ></Image>
                    <p>Form submitted successfully!</p>
                  </div>
                </div>
              )}

              {formState.showErrorPopup && (
                <div className="w-full h-screen bg-[rgba(0,0,0,.3)] fixed left-0 top-0 z-50 flex justify-center items-center">
                  <div className=" bg-[#fff] p-8 rounded-md text-[15px] flex justify-center items-center w-[40%]">
                    <p>Something went wrong. Try again.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
