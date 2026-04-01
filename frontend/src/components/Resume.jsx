'use client';

import React from "react";
import { personalInfo } from "../mock";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Download, FileText } from "lucide-react";

const Resume = () => {
  const handleDownloadResume = () => {
    window.open(personalInfo.resumeUrl, "_blank");
  };

  const handlePreviewResume = () => {
    window.open(personalInfo.resumeUrl, "_blank");
  };

  return (
    <section id="resume" className="bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Resume</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Download or preview my complete resume
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-2 border-gray-200 hover:border-blue-500 transition-all card-hover">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText size={40} className="text-white" />
              </div>
              <CardTitle className="text-2xl">Professional Resume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-center text-gray-600">
                  View my complete professional background, skills, and experience in a
                  detailed PDF format.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button
                    onClick={handlePreviewResume}
                    variant="outline"
                    className="border-2 border-black text-black hover:bg-gray-100 px-6 py-6 text-base font-medium flex items-center gap-2"
                  >
                    <FileText size={18} />
                    Preview Resume
                  </Button>
                  <Button
                    onClick={handleDownloadResume}
                    className="bg-black text-white hover:bg-gray-800 px-6 py-6 text-base font-medium flex items-center gap-2"
                  >
                    <Download size={18} />
                    Download Resume
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Resume;
