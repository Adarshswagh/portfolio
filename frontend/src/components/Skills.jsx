'use client';

import React, { useState, useEffect } from "react";
import { skills } from "../mock";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const Skills = () => {
  const [activeTab, setActiveTab] = useState("backend");
  const [titleRef, titleVisible] = useScrollAnimation();
  const [tabsRef, tabsVisible] = useScrollAnimation();
  const [animateProgress, setAnimateProgress] = useState(false);

  useEffect(() => {
    if (tabsVisible) {
      // Delay progress bar animation slightly
      setTimeout(() => setAnimateProgress(true), 200);
    }
  }, [tabsVisible]);

  const skillCategories = [
    { id: "backend", label: "Backend", skills: skills.backend },
    { id: "frontend", label: "Frontend", skills: skills.frontend },
    { id: "database", label: "Database", skills: skills.database },
    { id: "tools", label: "Tools", skills: skills.tools }
  ];

  return (
    <section id="skills" className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          ref={titleRef}
          className={`text-center mb-12 scroll-animate ${titleVisible ? 'visible' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My technical skills and proficiencies across different technologies
          </p>
        </div>

        <div
          ref={tabsRef}
          className={`scroll-animate ${tabsVisible ? 'visible' : ''}`}
        >
          <Tabs defaultValue="backend" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-gray-900 mb-8">
              {skillCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-300"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {skillCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {category.skills.map((skill, index) => (
                    <Card
                      key={index}
                      className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-all duration-300 card-hover animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-6">
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="text-lg font-semibold text-white">
                            {skill.name}
                          </h3>
                          <span className="text-blue-500 font-bold">{skill.level}%</span>
                        </div>
                        <Progress 
                          value={animateProgress ? skill.level : 0} 
                          className="h-2 transition-all duration-1000 ease-out"
                          style={{ transitionDelay: `${index * 0.1}s` }}
                        />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Skills;
