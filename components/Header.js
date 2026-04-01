import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import menubar from "../public/icons/menubar.svg";
import navarrow from "../public/icons/nav-arrow.svg";
import headerIcon from "../public/icons/headerIcon.svg";
import { useRouter } from "next/router";
import logo from "../public/icons/piraiyuga_logo.svg";

function NavLink({ to, children }) {
  return (
    <Link href={to} className={`mx-4`}>
      {children}
    </Link>
  );
}

function MobileNav({ open, setOpen }) {
  const [openTab, setOpenTab] = useState(false);
  const [openIdtTab, setOpenIdtTap] = useState(false);
  const blogUrl = process.env.NEXT_PUBLIC_BLOG_URL;
  return (
    <div
      className={`fixed top-0 left-0 h-full w-screen  sm:w-[100%]  z-50   bg-textWhite  ${
        open ? "translate-x-0" : " -translate-x-full "
      }transition-all lg:hidden duration-700 ease-in-out filter drop-shadow-md overflow-y-auto `}
    >
      <div className="px-[28px] flex items-center py-[17px] pt-[40px] bg-white ">
        {" "}
        <Link className="" href="/">
          <Image src={logo} alt="Pirai Yuga Logo" />
        </Link>
        <div>
          {open && (
            <div
              className="z-50 fixed pl-[120px] right-4 flex-col justify-between items-center lg:hidden"
              onClick={() => {
                setOpen(false);
                document.body.style.overflow = "visible";
              }}
            >
              <button className="w-[50px]  -mt-[15px]">
                <Image src={headerIcon} alt="navbutton" />
              </button>
              <span
                className={`h-1 w-full bg-black rounded-lg transform transition duration-300 ease-in-out ${
                  open ? "rotate-45 translate-y-3.5" : ""
                }`}
              />
              <span
                className={`h-1 w-full bg-black rounded-lg transition-all duration-300 ease-in-out ${
                  open ? "w-0" : "w-full"
                }`}
              />
              <span
                className={`h-1 w-full bg-black rounded-lg transform transition duration-300 ease-in-out ${
                  open ? "-rotate-45 -translate-y-3.5" : ""
                }`}
              />
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col justify-around px-[28px] text-textDarkBlue">
        <ul>
          <Link
            // className="text-xl font-medium my-4"
            href="/"
            onClick={() =>
              setTimeout(() => {
                setOpen(!open);
              }, 100)
            }
          >
            <li className="text-xl font-medium my-4">Home</li>
          </Link>
          <div className="w-full  h-[3px] bg-bgPrimaryRed"> </div>

          <div className="my-4 w-full ">
            <div
              className="flex justify-between items-center"
              onClick={() => setOpenTab(!openTab)}
            >
              <Link
                // className="text-xl font-medium"
                href="/service/"
              >
                <li className="text-xl font-medium">Services</li>
              </Link>
              <Image
                src={navarrow}
                alt="dropdown"
                className={`transition-transform duration-300 ${
                  open ? "rotate-90" : ""
                }`}
              />
            </div>

            {openTab && (
              <div className="flex flex-col pl-[20px]">
                {/* <Link
                  href="/Security"
                  onClick={() =>
                    setTimeout(() => {
                      setOpen(!open);
                    }, 100)
                  }
                >
                  <li className="text-xl font-medium my-2">Security</li>
                </Link> */}
                <Link
                  href="/aimlsolution/"
                  onClick={() =>
                    setTimeout(() => {
                      setOpen(!open);
                    }, 100)
                  }
                >
                  <li className="text-xl font-medium my-2">AI-ML Solution</li>
                </Link>
                <Link
                  href="/erp-implementation/"
                  onClick={() =>
                    setTimeout(() => {
                      setOpen(!open);
                    }, 100)
                  }
                >
                  <li className="text-xl font-medium my-2">
                    ERP Implementation
                  </li>
                  <Link
                    href="/security/"
                    onClick={() =>
                      setTimeout(() => {
                        setOpen(!open);
                      }, 100)
                    }
                  >
                    <li className="text-xl font-medium my-2">Security</li>
                    <Link
                      href="/aipowered-mrp/"
                      onClick={() =>
                        setTimeout(() => {
                          setOpen(!open);
                        }, 100)
                      }
                    >
                      <li className="text-xl font-medium my-2">
                        AI Powered MRP
                      </li>
                    </Link>
                  </Link>
                </Link>
                <Link
                  href="/application/"
                  onClick={() =>
                    setTimeout(() => {
                      setOpen(!open);
                    }, 100)
                  }
                >
                  <li className="text-xl font-medium my-2">
                    App Modernization
                  </li>
                </Link>
                <Link
                  href="/cloud/"
                  onClick={() =>
                    setTimeout(() => {
                      setOpen(!open);
                    }, 100)
                  }
                >
                  <li className="text-xl font-medium my-2">Cloud Orchestration</li>
                </Link>
                <Link
                  // className="text-xl font-medium mt-1 mb-2"
                  href="/devops/"
                  onClick={() =>
                    setTimeout(() => {
                      setOpen(!open);
                    }, 100)
                  }
                >
                  <li className="text-xl font-medium mt-1 mb-2">
                    DevOps Services
                  </li>
                </Link>
                {/* <Link
                  // className="text-xl font-medium mt-2"
                  href="/qualityengineering/"
                  onClick={() =>
                    setTimeout(() => {
                      setOpen(!open);
                    }, 100)
                  }
                >
                  <li className="text-xl font-medium mt-2">
                    Quality Engineering
                  </li>
                </Link> */}
              </div>
            )}
          </div>
          <div className="w-[100%] h-[3px] bg-bgPrimaryRed" />
          <div
            className="flex my-3 justify-between items-center"
            onClick={() => setOpenIdtTap(!openIdtTab)}
          >
            <Link
              // className="text-xl font-medium"
              href="/industries/"
            >
              <li className="text-xl font-medium">Industries</li>
            </Link>
            <Image
              src={navarrow}
              alt="dropdown"
              className={`transition-transform duration-300 ${
                open ? "rotate-90" : ""
              }`}
            />
          </div>

          {openIdtTab && (
            <div className="flex flex-col pl-[20px]">
              <Link
                href="/industries/#banking"
                onClick={() =>
                  setTimeout(() => {
                    setOpen(!open);
                  }, 100)
                }
              >
                <li className="text-xl font-medium my-2">Banking</li>
              </Link>
              <Link
                // className="text-xl font-medium mt-1 mb-2"
                href="/industries/#retail"
                onClick={() =>
                  setTimeout(() => {
                    setOpen(!open);
                  }, 100)
                }
              >
                <li className="text-xl font-medium mt-1 mb-2">Retail</li>
              </Link>
              <Link
                // className="text-xl font-medium mt-2"
                href="/industries/#telecom"
                onClick={() =>
                  setTimeout(() => {
                    setOpen(!open);
                  }, 100)
                }
              >
                <li className="text-xl font-medium mt-2">Telecom</li>
              </Link>
              <Link
                href="/industries/#engineering"
                onClick={() =>
                  setTimeout(() => {
                    setOpen(!open);
                  }, 100)
                }
              >
                <li className="text-xl font-medium my-2">Engineering</li>
              </Link>

              <Link
                href="/industries/#hightech"
                onClick={() =>
                  setTimeout(() => {
                    setOpen(!open);
                  }, 100)
                }
              >
                <li className="text-xl font-medium my-2">High Technology</li>
              </Link>
            </div>
          )}
          <div className="w-[100%] h-[3px] bg-bgPrimaryRed"></div>
          {/* <Link
            href="/career/"
            onClick={() =>
              setTimeout(() => {
                setOpen(!open);
              }, 100)
            }
          >
            <li className="text-xl font-medium my-4">Careers</li>
          </Link> */}
          {/* <div className="w-[100%] h-[3px] bg-bgPrimaryRed"></div> */}
          <Link
            // className="text-xl font-medium my-4"
            href="/blogs/"
            onClick={() =>
              setTimeout(() => {
                setOpen(!open);
              }, 100)
            }
          >
            <li className="text-xl font-medium my-4">Blogs</li>
          </Link>
          <div className="w-[100%] h-[3px] bg-bgPrimaryRed"></div>
          <Link
            // className="text-xl font-medium my-4"
            href="/about/"
            onClick={() =>
              setTimeout(() => {
                setOpen(!open);
              }, 100)
            }
          >
            <li className="text-xl font-medium my-4">About Us</li>
          </Link>
          <div className="w-[100%] h-[3px] bg-bgPrimaryRed"></div>
          <Link
            // className="text-xl font-medium my-4"
            href="/contact-us/"
            onClick={() =>
              setTimeout(() => {
                setOpen(!open);
              }, 100)
            }
          >
            <li className="text-xl font-medium my-4">Contact Us</li>
          </Link>
          <div className="w-[100%] h-[3px] bg-bgPrimaryRed mb-[100px]"></div>
        </ul>
      </div>
    </div>
  );
}
export default function Header() {
  const [open, setOpen] = useState(false);
  const blogUrl = process.env.NEXT_PUBLIC_BLOG_URL;
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 150) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };
  useEffect(() => {
    if (window.location.pathname.includes("profile-experience")) {
      setScrolled(true);
    }
  }, []);

  useEffect(() => {
    if (!window.location.pathname.includes("profile-experience")) {
      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = "visible";
  }, []);

  const router = useRouter();

  useEffect(() => {
    console.log(router.pathname);
    switch (router.pathname) {
      case "/":
        document.getElementById("home").style.backgroundColor = "#e3e6ed";
        break;
      case "/service":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        break;
      case "/devops":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        document.getElementById("devOps").style.color = "#031555";
        break;
      case "/aimlsolution":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        document.getElementById("aimlsolution").style.color = "#031555";
        break;
      case "/erp-implementation":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        document.getElementById("erp-implementation").style.color = "#031555";
        break;
      case "/security":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        document.getElementById("security").style.color = "#031555";
        break;
      case "/cloud":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        document.getElementById("cloud").style.color = "#031555";
        break;
      case "/application":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        document.getElementById("application").style.color = "#031555";
        break;
      case "/aipowered-mrp":
        document.getElementById("service").style.backgroundColor = "#e3e6ed";
        document.getElementById("aipowered").style.color = "#031555";
        break;
      // case "/qualityengineering":
      //   document.getElementById("service").style.backgroundColor = "#e3e6ed";
      //   document.getElementById("qualityengineering").style.color = "#031555";
      //   break;
      case "/about":
        document.getElementById("about").style.backgroundColor = "#e3e6ed";
        break;
      case "/contact-us":
        document.getElementById("contact-us").style.backgroundColor = "#e3e6ed";
        break;
      case "/industries":
        document.getElementById("industries").style.backgroundColor = "#e3e6ed";
        break;
      case "/career":
        document.getElementById("career").style.backgroundColor = "#e3e6ed";
        break;
      case "/blogs":
        document.getElementById("blogs").style.backgroundColor = "#e3e6ed";
        break;
    }
  });

  return (
    <header>
      <MobileNav open={open} setOpen={setOpen} />
      <div
        className={`hdr-sty h-[100%] lg:h-11 lg:py-10  lg:bg-[#ffffff] z-50  lg:fixed lg:top-0 lg:left-0 lg:right-0 text-black lg:text-white bg-white ${
          scrolled
            ? "w-[100%]"
            : "w-[100%] md:w-[80%] mx-auto md:mt-[2%] md:rounded-[50px]"
        }`}
        style={{ transition: "width 0.3s ease" }}
      >
        <div className="max-w-screen-2x h-full w-[100%] px-7 lg:mx-auto flex items-center justify-between">
          <div className="text-textWhite py-6 cursor-pointer lg:w-[18%]  2xl:w-[12%]">
            <Link href="/" aria-label="Go home">
              <Image src={logo} alt="logo" className="w-[100%]" />
            </Link>
          </div>

          <div className="lg:w-[89%] xl:[50%] text-[16px] p-3  justify-end hidden lg:flex">
            <ul
              className={`flex justify-between  items-center text-poppins ${
                scrolled ? "w-[60%]" : "w-[70%]"
              } `}
            >
              <Link href="/" className="">
                <li
                  className="py-2 px-3 text-[16px]  text-[#031555] bg-[#ffffff] z-20 rounded-[15px] font-medium transition-all duration-300 cursor-pointer"
                  id="home"
                >
                  Home
                </li>
              </Link>
              <div className="relative group hover:bg-[#e3e6ed] z-20 rounded-[15px] ">
                <Link href="/service/" className="">
                  <button
                    className="text-[#031555] ss text-[16px] font-medium hover:bg-[#e3e6ed] px-3 py-2 rounded-[15px] flex items-center transition-all duration-800 cursor-pointer"
                    id="service"
                  >
                    Services
                    <Image
                      src={navarrow}
                      alt="dropdown"
                      className="transition-transform duration-300 group-hover:rotate-90"
                    />
                  </button>
                </Link>
                <div className="absolute -left-[45px] text-center w-[205px]   hidden  bg-[#e3e6ed] text-white py-2 mt-0 ml-2 rounded-[18px] group-hover:block transition-all duration-800 cursor-pointer">
                  <Link
                    href="/aimlsolution/"
                    className="block px-5 py-2 text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300 cursor-pointer"
                    id="aimlsolution"
                  >
                    AI-ML Solution
                  </Link>
                  <Link
                    href="/erp-implementation/"
                    className="block px-5 py-2 text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300 cursor-pointer"
                    id="erp-implementation"
                  >
                    ERP Implementation
                  </Link>
                  <Link
                    href="/security/"
                    className="block px-5 py-2 text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300 cursor-pointer"
                    id="security"
                  >
                    Security
                  </Link>
                  <Link
                    href="/aipowered-mrp/"
                    className="block px-5 py-2 text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300 cursor-pointer"
                    id="aipowered"
                  >
                    AI Powered MRP
                  </Link>
                  <Link
                    href="/application/"
                    className="block px-5 py-2 text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300 cursor-pointer"
                    id="application"
                  >
                    App Modernization
                  </Link>
                  <Link
                    href="/cloud/"
                    className="block px-5 py-2 text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300 cursor-pointer"
                    id="cloud"
                  >
                    Cloud Orchestration
                  </Link>
                  <Link
                    href="/devops/"
                    className="block px-5 py-2 text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300 cursor-pointer"
                    id="devOps"
                  >
                    DevOps Services
                  </Link>
                </div>
              </div>

              <div className="relative group hover:bg-[#E3E6ED] z-20  rounded-[15px] transition-all duration-300 cursor-pointer">
                <Link href="/industries/">
                  <button
                    className="text-[#031555]  text-[16px] font-medium hover:bg-[#e3e6ed] px-3 py-2 rounded-[15px]  flex items-center"
                    id="industries"
                  >
                    Industries
                    <Image
                      src={navarrow}
                      alt="dropdown"
                      className="transition-transform duration-300  group-hover:rotate-90"
                    />
                  </button>
                </Link>
                <div className="absolute  -left-[30px] w-[184px] transition-all duration-300  z-10 text-center hidden  bg-[#e3e6ed] text-white py-2 mt-0 ml-2 rounded-[18px] group-hover:block">
                  <Link
                    href="industries/#banking"
                    className="block px-4 py-[7px] text-textprimarygrey text-[16px]  font-medium  hover:text-[#031555] transition-all duration-300"
                  >
                    Banking
                  </Link>
                  <Link
                    href="industries/#insurance"
                    className="block px-4 py-[7px] text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300"
                  >
                    Insurance
                  </Link>
                  <Link
                    href="industries/#retail"
                    className="block px-4 py-[7px] text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300"
                  >
                    Retail
                  </Link>
                  <Link
                    href="industries/#telecom"
                    className="block px-4 py-[7px] text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300"
                  >
                    Telecom
                  </Link>
                  <Link
                    href="industries/#engineering"
                    className="block px-4 py-[7px] text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300"
                  >
                    Engineering
                  </Link>
                  <Link
                    href="industries/#hightech"
                    className="block px-4 py-[7px] text-textprimarygrey text-[16px] font-medium hover:text-[#031555] transition-all duration-300"
                  >
                    High Technology
                  </Link>
                </div>
              </div>
              <Link href="/blogs/">
                <li
                  className="py-2 px-3 text-[16px] rounded-[15px] hover:bg-[#e3e6ed] text-[#031555] font-medium transition-all duration-300 cursor-pointer"
                  id="blogs"
                >
                  Blogs
                </li>
              </Link>
              <Link href="/about/">
                <li
                  className="py-2 px-3 text-[16px] rounded-[15px] hover:bg-[#e3e6ed] text-[#031555] font-medium transition-all duration-300 cursor-pointer"
                  id="about"
                >
                  About Us
                </li>
              </Link>
            </ul>
            <div className="">
              <Link href="/contact-us/">
                <button
                  className="body-font font-poppins rounded-[50px] text-[16px] py-2 px-4 bg-textWhite text-[#415FF2] shadow-inset-new"
                  id="contact-us"
                >
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
          {!open && (
            <div
              className="z-50  relative -right-4  flex-col pt-[15px]  pl-[120px]  items-center lg:hidden "
              onClick={() => {
                setOpen(true);
                document.body.style.overflow = "hidden";
              }}
            >
              <button className="w-[50px] ">
                <Image src={menubar} alt="navbutton" />
              </button>
              <span
                className={`h-1 w-full  bg-black rounded-lg transform transition-all duration-300 ease-in-out ${
                  open ? "rotate-45 translate-y-3.5" : ""
                }`}
              />
              <span
                className={`h-1 w-full bg-black rounded-lg transition-all duration-300 ease-in-out ${
                  open ? "w-0" : "w-full"
                }`}
              />
              <span
                className={`h-1 w-full bg-black rounded-lg transform transition duration-300 ease-in-out ${
                  open ? "-rotate-45 -translate-y-3.5" : ""
                }`}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
