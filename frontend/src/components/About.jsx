import React from "react";
import { about } from "../mock";
import { Card } from "./ui/card";

const About = () => {
  return (
    <section id="about" className="bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Summary */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              {about.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              {about.strengths.map((strength, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>

          {/* Right side - Highlights */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 bg-black text-white hover:bg-gray-900 transition-colors card-hover">
              <div className="text-4xl font-bold text-blue-500 mb-2">2+</div>
              <div className="text-gray-400">Years Experience</div>
            </Card>
            <Card className="p-6 bg-black text-white hover:bg-gray-900 transition-colors card-hover">
              <div className="text-4xl font-bold text-blue-500 mb-2">15+</div>
              <div className="text-gray-400">Projects Completed</div>
            </Card>
            <Card className="p-6 bg-black text-white hover:bg-gray-900 transition-colors card-hover">
              <div className="text-4xl font-bold text-blue-500 mb-2">10+</div>
              <div className="text-gray-400">Technologies</div>
            </Card>
            <Card className="p-6 bg-black text-white hover:bg-gray-900 transition-colors card-hover">
              <div className="text-4xl font-bold text-blue-500 mb-2">100%</div>
              <div className="text-gray-400">Client Satisfaction</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
