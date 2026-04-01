import React from "react";
import { experience } from "../mock";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Briefcase } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My professional journey and career milestones
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experience.map((exp) => (
            <Card
              key={exp.id}
              className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-all card-hover"
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500 rounded-lg">
                    <Briefcase size={24} className="text-white" />
                  </div>
                  <div className="flex-grow">
                    <CardTitle className="text-2xl text-white mb-1">
                      {exp.role}
                    </CardTitle>
                    <div className="flex flex-col md:flex-row md:items-center md:gap-4 text-gray-400">
                      <span className="font-semibold text-blue-400">{exp.company}</span>
                      <span className="hidden md:block">•</span>
                      <span>{exp.duration}</span>
                      <span className="hidden md:block">•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, index) => (
                    <li
                      key={index}
                      className="text-gray-300 flex items-start gap-3"
                    >
                      <span className="text-blue-500 mt-1">▹</span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
