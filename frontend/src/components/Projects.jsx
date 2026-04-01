'use client';

import React from "react";
import { projects } from "../mock";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "./ui/badge";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const Projects = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [projectsRef, projectsVisible] = useScrollAnimation();

  return (
    <section id="projects" className="bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          ref={titleRef}
          className={`text-center mb-12 scroll-animate ${titleVisible ? 'visible' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work and technical projects
          </p>
        </div>

        <div
          ref={projectsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className={`border-2 border-gray-200 hover:border-blue-500 transition-all duration-300 card-hover flex flex-col shine-effect scroll-animate ${projectsVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-gray-600 mb-4 line-clamp-4">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="bg-gray-100 text-gray-800 hover:bg-gray-200 transition-all duration-200 hover:scale-105"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex gap-3">
                {project.liveUrl && (
                  <Button
                    onClick={() => window.open(project.liveUrl, "_blank")}
                    className="bg-black text-white hover:bg-gray-800 flex items-center gap-2 transition-all duration-300 hover:scale-105"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </Button>
                )}
                {project.githubUrl && (
                  <Button
                    onClick={() => window.open(project.githubUrl, "_blank")}
                    variant="outline"
                    className="border-black text-black hover:bg-gray-100 flex items-center gap-2 transition-all duration-300 hover:scale-105"
                  >
                    <Github size={16} />
                    GitHub
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
