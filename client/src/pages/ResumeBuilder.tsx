import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Upload, Loader2 } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { parseResume } from "@/lib/resumeParser";
import { toast } from "sonner";

export default function ResumeBuilder() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: "",
    experience: "",
    skills: "",
  });
  const [uploadedResume, setUploadedResume] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File too large", {
        description: "Please upload a file smaller than 5MB"
      });
      return;
    }

    setUploadedResume(file);
    setIsParsing(true);

    try {
      toast.info("Parsing resume...", {
        description: "Extracting information from your resume"
      });

      const parsed = await parseResume(file);
      
      // Auto-fill form with parsed data
      setFormData({
        fullName: parsed.fullName || formData.fullName,
        email: parsed.email || formData.email,
        phone: parsed.phone || formData.phone,
        category: formData.category, // Keep existing category
        experience: parsed.experience || formData.experience,
        skills: parsed.skills || formData.skills,
      });

      toast.success("Resume parsed successfully!", {
        description: "Form fields have been auto-filled. Please review and edit as needed."
      });
    } catch (error) {
      console.error('Resume parsing error:', error);
      toast.error("Parsing failed", {
        description: "Could not extract information. Please fill the form manually."
      });
    } finally {
      setIsParsing(false);
    }
  };

  const categories = [
    "Software Engineers",
    "Software Developers",
    "QA Engineers / Testers",
    "Web Developers",
    "UI/UX Designers",
    "Data Scientists",
    "Machine Learning Engineers",
    "Cloud Engineers",
    "DevOps Engineers",
    "Mobile Developers",
    "Product Managers (Technical)",
    "Maintenance Technician",
    "Electromechanical Technician",
    "PLC Programmer/Technician",
    "Electrical Engineer",
    "Industrial Automation Engineer",
    "Medical/Healthcare IT",
    "Data Mining Specialist",
    "Education/Training",
    "Translator/Localization",
    "IT Support/General IT",
    "Entry Level Software Engineer",
    "Computer and Information Research Scientists",
    "Computer Network Architects",
    "Computer Programmers",
    "Computer Support Specialists",
    "Computer Systems Analysts",
    "Database Administrators",
    "Information Security Analysts",
    "Network and Systems Administrators",
    "Software Quality Assurance Analysts",
    "Web and Digital Interface Designers",
    "Cybersecurity Specialists",
    "AI/ML Specialists",
    "Blockchain Developers",
    "Game Developers",
    "Embedded Systems Engineers",
    "Site Reliability Engineers",
    "Technical Writers",
    "Business Intelligence Analysts",
    "Systems Engineers"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save profile to localStorage for cover letter generation
    localStorage.setItem('userProfile', JSON.stringify(formData));
    
    toast.success("Profile saved successfully!", {
      description: "Your profile will be used for generating customized cover letters"
    });
    
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-yellow-400">
      {/* Header */}
      <header className="bg-black border-b-4 border-yellow-400 sticky top-0 z-50 shadow-lg">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-black">Resume Builder</h1>
            <Button asChild variant="outline" size="sm" className="border-yellow-400 text-black hover:bg-yellow-400 hover:text-black">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Jobs
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="max-w-4xl mx-auto">
          {/* Quick Upload Section */}
          <Card className="mb-8 bg-gradient-to-r from-yellow-500 to-yellow-600 border-yellow-400">
            <CardHeader>
              <CardTitle className="text-2xl text-black flex items-center gap-2">
                <Upload className="w-6 h-6" />
                Quick Upload - AI Resume Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-black">
                Upload your existing resume and let AI generate tailored versions for each job posting.
              </p>
              <div className="flex gap-4">
                <Input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="flex-1 bg-yellow-400"
                />
                <Button className="bg-black text-black hover:bg-yellow-500">
                  Generate AI Resumes
                </Button>
              </div>
              <p className="text-sm text-black">
                * AI integration ready - connect to OpenAI API for automated document generation
              </p>
            </CardContent>
          </Card>

          {/* Manual Form */}
          <Card className="bg-blue-50 border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl">Build Your Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Resume Upload Option */}
                <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
                  <Label htmlFor="resumeUpload" className="text-lg font-semibold mb-2 block">
                    Upload Existing Resume (Optional)
                  </Label>
                  <p className="text-sm text-gray-600 mb-3">
                    Have a resume already? Upload it here and we'll help you enhance it.
                  </p>
                  <div className="flex items-center gap-3">
                    <Input
                      id="resumeUpload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      className="flex-1"
                      disabled={isParsing}
                    />
                    {isParsing && (
                      <span className="text-sm text-gray-600 font-medium flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Parsing...
                      </span>
                    )}
                    {uploadedResume && !isParsing && (
                      <span className="text-sm text-green-600 font-medium">
                        ✓ {uploadedResume.name}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Accepted formats: PDF, DOC, DOCX (Max 5MB)
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <Label htmlFor="category">Job Category (40+ options)</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your category" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="experience">Experience Summary</Label>
                  <Textarea
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    placeholder="Describe your work experience..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="skills">Skills (comma-separated)</Label>
                  <Textarea
                    id="skills"
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                    placeholder="JavaScript, React, Node.js, Python..."
                    rows={3}
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="submit" className="flex-1 bg-gray-600 hover:bg-yellow-600">
                    Save Profile
                  </Button>
                  <Button type="button" variant="outline" className="flex-1">
                    Preview Resume
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
