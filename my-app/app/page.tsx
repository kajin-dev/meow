"use client";

import { useState } from "react";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const languages = [
    ["Polski", "العربية", "Česky", "Deutsch"],
    ["English", "Español", "Filipino", "Français"],
    ["हिन्दी", "Bahasa Indonesia", "Italiano", "עברית"],
    ["Bahasa Melayu", "Nederlands", "Português", "Română"],
    ["Русский", "Türkçe", "Українська", "Tiếng Việt"],
    ["Português Brasileiro", "", "", ""],
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setOpen(false);
  };

  const handleClick = (name: string) => {
    alert(`${name} clicked`);
  };

  return (
    <main className="min-h-screen bg-[#ffffff] relative overflow-x-hidden">
      {/* decorative shapes */}
      <img
        src="/img/orangebot.svg"
        alt="left shape"
        className="fixed bottom-[0px] left-[-1px] w-[200px] z-0 max-[375px]:w-[110px]"
      />

      <img
        src="/img/orangetop.svg"
        alt="right shape"
        className="fixed top-[-1px] right-[0px] w-[251px] z-0 max-[375px]:w-[120px]"
      />

      {/* navbar */}
      <div className="relative z-20 flex justify-between items-center px-38 py-4 max-[375px]:px-4">
        <a href="https://www.wattpad.com">
          <img
            src="/img/wp-logo-orange.png"
            alt="wattpad logo"
            className="w-[123px] z-0 cursor-pointer max-[375px]:w-[90px]"
          />
        </a>

        <div className="flex items-center gap-4 max-[375px]:gap-2">
          {/* language dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1 cursor-pointer select-none"
            >
              <span className="text-[#1f2d5c] text-[14px] max-[375px]:text-[12px]">
                {selectedLanguage}
              </span>

              <svg
                className={`w-5 h-8 text-[#1f2d5c] transition-transform duration-200 max-[375px]:w-4 max-[375px]:h-6 ${
                  open ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 19 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {open && (
              <div className="absolute top-10 -right-6 w-[735px] bg-[#ffffff] border border-gray-300 rounded-[3px] shadow-[0_10px_10px_rgba(0,0,0,0.25)] z-50 overflow-hidden max-[375px]:right-0 max-[375px]:w-[92vw]">
                {languages.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="grid grid-cols-4 border-b border-gray-300 last:border-b-0 max-[375px]:grid-cols-2"
                  >
                    {row.map((language, colIndex) => (
                      <div
                        key={colIndex}
                        className="border-r border-gray-300 last:border-r-0"
                      >
                        {language ? (
                          <button
                            type="button"
                            onClick={() => handleLanguageSelect(language)}
                            className={`w-full min-h-[25px] px-6 py-1.5 text-left text-[14.5px] text-[#333333] hover:bg-[#efefef] max-[375px]:px-3 max-[375px]:py-1 max-[375px]:text-[12px] ${
                              language === selectedLanguage
                                ? "font-semibold"
                                : "font-normal"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              {language === selectedLanguage && (
                                <span className="text-[13px] text-gray-500 max-[375px]:text-[11px]">
                                  ✔
                                </span>
                              )}
                              <span>{language}</span>
                            </span>
                          </button>
                        ) : (
                          <div className="min-h-[10px]"></div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <a
            href="https://www.wattpad.com/signup"
            className="text-[#1f2d5c] px-7 py-3 rounded-full text-[14px] font-medium inline-block max-[375px]:px-3 max-[375px]:py-2 max-[375px]:text-[12px]"
          >
            Sign up
          </a>
        </div>
      </div>

      {/* main content */}
      <div className="relative z-10 flex items-start justify-between px-14 pt-6 ml-27 max-[375px]:flex-col max-[375px]:items-center max-[375px]:justify-start max-[375px]:px-4 max-[375px]:pt-4 max-[375px]:ml-0 max-[375px]:gap-6">
        {/* left image */}
        <div className="w-[51%] flex justify-center max-[375px]:w-full max-[375px]:order-2">
          <img
            src="/img/hero-devices.png"
            alt="hero devices"
            className="w-[790px] max-w-full object-contain mt-3 max-[375px]:w-[260px] max-[375px]:mt-0"
          />
        </div>

        {/* login card */}
        <div className="w-[385px] bg-white/0 shadow-[0_5px_10px_rgba(0,0,0,0.1)] px-12 py-14 mr-27 -mt-3 max-[375px]:w-full max-[375px]:max-w-[340px] max-[375px]:px-6 max-[375px]:py-8 max-[375px]:mr-0 max-[375px]:mt-0 max-[375px]:order-1">
          <h2 className="text-[27px] text-black font-bold tracking-[-0.4px] text-center mb-10 mt-2 max-[375px]:text-[22px] max-[375px]:mb-7">
            Log in to Wattpad
          </h2>

          <div className="flex flex-col gap-6 max-[375px]:gap-4">
            <button
              type="button"
              onClick={() => handleClick("Log in with Google")}
              className="border-2 border-black rounded-full py-2 text-[15px] font-semibold text-black max-[375px]:text-[14px]"
            >
              Log in with Google
            </button>

            <button
              type="button"
              onClick={() => handleClick("Log in with Facebook")}
              className="border-2 border-black rounded-full py-2 text-[15px] font-semibold text-black max-[375px]:text-[14px]"
            >
              Log in with Facebook
            </button>

            <div className="flex items-center gap-4">
              <div className="h-[1px] bg-gray-300 flex-1"></div>
              <span className="text-gray-500 text-[14px] max-[375px]:text-[13px]">
                or
              </span>
              <div className="h-[1px] bg-gray-300 flex-1"></div>
            </div>

            <button
              type="button"
              onClick={() => handleClick("Log in with Email")}
              className="bg-[#1f1f23] text-white rounded-full py-3 text-[15px] font-semibold hover:bg-[#686868] max-[375px]:text-[14px]"
            >
              Log in with Email
            </button>

            <button
              type="button"
              onClick={() => handleClick("Forgot password")}
              className="text-center text-[15px] font-semibold text-[#28282B] font-arial mt-2 hover:bg-[#f6f6f6] rounded-full py-3 max-[375px]:text-[14px] max-[375px]:mt-1"
            >
              Forgot password?
            </button>

            <button
              type="button"
              onClick={() => handleClick("Sign up from login card")}
              className="text-center text-[15px] font-semibold text-black mt-3 hover:bg-[#f6f6f6] rounded-full py-3 max-[375px]:text-[14px] max-[375px]:mt-1"
            >
              Don't have an account? Sign up
            </button>
          </div>
        </div>
      </div>

      {/* footer */}
      <footer className="relative z-10 mt-4 pb-10 text-center text-[12px] text-[#2b2b2b] font-semibold mb-10 max-[375px]:mt-8 max-[375px]:text-[11px] max-[375px]:px-4">
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-3 px-6 max-[375px]:gap-x-3 max-[375px]:gap-y-2 max-[375px]:px-2">
          <button
            type="button"
            onClick={() => handleClick("Wattpad Originals")}
            className="hover:underline"
          >
            Wattpad Originals
          </button>
          <button
            type="button"
            onClick={() => handleClick("Try Premium")}
            className="hover:underline"
          >
            Try Premium
          </button>
          <button
            type="button"
            onClick={() => handleClick("Get the App")}
            className="hover:underline"
          >
            Get the App
          </button>
          <button
            type="button"
            onClick={() => handleClick("Language")}
            className="hover:underline"
          >
            Language
          </button>
          <button
            type="button"
            onClick={() => handleClick("Writers")}
            className="hover:underline"
          >
            Writers
          </button>
          <span>|</span>
          <button
            type="button"
            onClick={() => handleClick("Brand Partnerships")}
            className="hover:underline"
          >
            Brand Partnerships
          </button>
          <button
            type="button"
            onClick={() => handleClick("Jobs")}
            className="hover:underline"
          >
            Jobs
          </button>
          <button
            type="button"
            onClick={() => handleClick("Press")}
            className="hover:underline"
          >
            Press
          </button>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-3 mt-4 px-6 max-[375px]:gap-x-3 max-[375px]:gap-y-2 max-[375px]:mt-3 max-[375px]:px-2">
          <button
            type="button"
            onClick={() => handleClick("Terms")}
            className="hover:underline"
          >
            Terms
          </button>
          <button
            type="button"
            onClick={() => handleClick("Privacy")}
            className="hover:underline"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => handleClick("Payment Policy")}
            className="hover:underline"
          >
            Payment Policy
          </button>
          <button
            type="button"
            onClick={() => handleClick("Accessibility")}
            className="hover:underline"
          >
            Accessibility
          </button>
          <button
            type="button"
            onClick={() => handleClick("Help")}
            className="hover:underline"
          >
            Help
          </button>
          <span className="font-normal text-gray-500">© 2026 Wattpad</span>
        </div>
      </footer>
    </main>
  );
}