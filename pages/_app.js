import CookiesBanner from "@/components/CookiesBanner";
import "@/styles/globals.css";
import Script from "next/script";
import React, { useState } from "react";

export default function App({ Component, pageProps }) {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = () => {
    const scrollTop =
      document.documentElement.scrollTop || document.body.scrollTop;
    setIsScrolled(scrollTop > 100);
  };

  React.useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-0MSYWRYT0Z"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-0MSYWRYT0Z', {
            page_path: window.location.pathname,
          });
        `,
        }}
      />
      <CookiesBanner />
      <style jsx global>{`
        .back-top-hidden {
          display: none !important;
        }
      `}</style>

      <Component {...pageProps} />
    </>
  );
}
