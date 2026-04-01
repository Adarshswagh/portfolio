'use client';

import React from "react";
import { about } from "../mock";
import { Card } from "./ui/card";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const About = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [contentRef, contentVisible] = useScrollAnimation();
  const [cardsRef, cardsVisible] = useScrollAnimation();

  return (
    <section id="about" className="bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          ref={titleRef}
          className={`text-center mb-12 scroll-animate ${titleVisible ? 'visible' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Summary */}
          <div
            ref={contentRef}
            className={`space-y-6 scroll-animate ${contentVisible ? 'visible' : ''}`}
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              {about.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              {about.strengths.map((strength, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium hover:bg-gray-200 transition-all duration-300 hover:scale-105 cursor-default"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {strength}
                </span>
              ))}\n            </div>
          </div>

          {/* Right side - Highlights */}
          <div
            ref={cardsRef}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "2+", label: "Years Experience", delay: 0.1 },
              { value: "15+", label: "Projects Completed", delay: 0.2 },
              { value: "10+", label: "Technologies", delay: 0.3 },
              { value: "100%", label: "Client Satisfaction", delay: 0.4 }
            ].map((stat, index) => (
              <Card
                key={index}
                className={`p-6 bg-black text-white hover:bg-gray-900 transition-all duration-300 card-hover scroll-animate ${cardsVisible ? 'visible' : ''}`}
                style={{ transitionDelay: `${stat.delay}s` }}
              >
                <div className="text-4xl font-bold text-blue-500 mb-2 animate-scale-in" style={{ animationDelay: `${stat.delay}s` }}>
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
