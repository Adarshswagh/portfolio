'use client';

import React from "react";
import { ArrowRight, Download } from "lucide-react";
import { personalInfo } from "../mock";
import { Button } from "./ui/button";

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadResume = () => {
    window.open(personalInfo.resumeUrl, "_blank");
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden"
    >
      {/* Animated geometric background */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="geometric-shape geometric-shape-1"></div>
        <div className="geometric-shape geometric-shape-2"></div>
        <div className="geometric-shape geometric-shape-3"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center space-y-8">
          {/* Greeting with fade in animation */}
          <div className="space-y-2 animate-fade-in-up">
            <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide">
              Hi, I'm
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight animate-scale-in stagger-1">
              {personalInfo.name}
            </h1>
          </div>

          {/* Title with stagger animation */}
          <div className="space-y-3 animate-fade-in-up stagger-2">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-200">
              {personalInfo.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light">
              {personalInfo.tagline}
            </p>
          </div>

          {/* CTA Buttons with animation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in-up stagger-3">
            <Button
              onClick={() => scrollToSection("#projects")}
              className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-base font-medium rounded-md transition-all duration-300 flex items-center gap-2 group shine-effect hover:scale-105"
            >
              View Projects
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
            <Button
              onClick={handleDownloadResume}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-6 text-base font-medium rounded-md transition-all duration-300 flex items-center gap-2 hover:scale-105"
            >
              <Download size={18} />
              Download Resume
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-16 animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-600 rounded-full mx-auto flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-gray-600 rounded-full animate-float"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
