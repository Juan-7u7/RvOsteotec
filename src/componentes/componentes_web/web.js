"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function WebDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Versiones");
  const router = useRouter(); // ✅ Next.js router

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);

    if (option === "WebGL") {
        router.push("/page_web"); 
      }
      

    if (option === "Realidad Virtual") {
      router.push("/"); 
    }
  };

  return (
    <div className="w-full flex justify-end pr-4 pt-4 z-50">
      <div className="relative inline-block text-left">
        <button
          onClick={toggleDropdown}
          className="bg-slate-800 no-underline group cursor-pointer relative shadow-2xl shadow-zinc-900 rounded-full p-px text-xs font-semibold leading-6 text-white inline-flex items-center"
        >
          <span className="absolute inset-0 overflow-hidden rounded-full">
            <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
          </span>
          <div className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-1 px-4 ring-1 ring-white/10">
            <span>{selectedOption}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`transform transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`}
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M10.75 8.75L14.25 12L10.75 15.25"
              />
            </svg>
          </div>
          <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40"></span>
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-zinc-950 shadow-lg ring-1 ring-white/10 focus:outline-none z-20">
            <div className="py-1">
              <button
                onClick={() => handleOptionClick("Realidad Virtual")}
                className="w-full text-left px-4 py-2 text-sm text-white hover:bg-slate-800"
              >
                Realidad Virtual
              </button>
              <button
                onClick={() => handleOptionClick("WebGL")}
                className="w-full text-left px-4 py-2 text-sm text-white hover:bg-slate-800"
              >
                WebGL
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
