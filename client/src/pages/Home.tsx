import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { Archive as ArchiveIcon, Briefcase, DollarSign, Download, ExternalLink, Eye, FileText, LogOut, MapPin, Pause, Play, Search, Volume2, Sparkles, ClipboardList, BookOpen, StickyNote, Crown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { generateCoverLetter } from "@/lib/coverLetterGenerator";
import { generateTailoredResume, generateRecommendationLetter } from "@/lib/documentGenerators";
import { generateInterviewPrep } from "@/lib/interviewPrep";
import InterviewPrep from "@/components/InterviewPrep";
import JobNotes from "@/components/JobNotes";
import CoverLetterModal from "@/components/CoverLetterModal";
import ApplicationTracker, { ApplicationStatus } from "@/components/ApplicationTracker";
import DocumentViewer from "@/components/DocumentViewer";
import { toast } from "sonner";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  requirements: string[];
  benefits: string[];
  applyUrl: string;
  category: string;
  resumeFile: string;
  coverLetterFile: string;
  recommendationLetter: string;
  jobNumber: number;
  resumeMarkdown?: string;
  coverLetterMarkdown?: string;
  recommendationMarkdown?: string;
  tailoredFor?: string;
  archived?: boolean;
}

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [jobTypeFilter, setJobTypeFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [showArchived, setShowArchived] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [, setLocation] = useLocation();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedNotesJob, setSelectedNotesJob] = useState<Job | null>(null);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [generatedCoverLetter, setGeneratedCoverLetter] = useState("");
  const [showCoverLetterModal, setShowCoverLetterModal] = useState(false);
  const [showApplicationTracker, setShowApplicationTracker] = useState(false);
  const [trackedApplications, setTrackedApplications] = useState<ApplicationStatus[]>([]);
  const [showDocumentViewer, setShowDocumentViewer] = useState(false);
  const [showInterviewPrep, setShowInterviewPrep] = useState(false);
  const [interviewPrepData, setInterviewPrepData] = useState<any>(null);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem("authenticated");
    setLocation("/login");
  };

  const handlePreview = (url: string) => {
    window.open(url, '_blank');
  };

  const toggleArchive = (jobId: number) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId ? { ...job, archived: !job.archived } : job
      )
    );
  };

  const handleGenerateCoverLetter = (job: Job) => {
    // Get user's profile data from localStorage or use defaults
    const savedProfile = localStorage.getItem('userProfile');
    const profileData = savedProfile ? JSON.parse(savedProfile) : {
      fullName: "Bertin Tshisuaka",
      email: "bertintshisuaka25@gmail.com",
      phone: "(678) 979-6811",
      category: job.category,
      experience: "Versatile engineer with dual expertise in Electromechanical Engineering and Software Engineering. 8+ years as Maintenance Engineer across multiple companies (electrical systems, PLC programming, troubleshooting, preventive maintenance). Founder of Divalaser Software Solutions with 10+ full-stack applications built for DRC market. Currently freelance Full Stack Developer at Absolute Software.",
      skills: "MERN Stack (MongoDB, Express.js, React, Node.js), JavaScript, TypeScript, Python, PLC Programming (Siemens, Allen-Bradley), Electrical Systems, AWS, Docker, QA Testing, Troubleshooting, Preventive Maintenance, Full Stack Development"
    };

    toast.info("Generating cover letter...", {
      description: "Creating a customized cover letter for this position"
    });

    const coverLetter = generateCoverLetter(profileData, job);
    setGeneratedCoverLetter(coverLetter);
    setSelectedJob(job);
    setShowCoverLetterModal(true);

    toast.success("Cover letter generated!", {
      description: "Review and customize as needed"
    });
  };

  const handleTrackApplication = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationTracker(true);
  };

  const handleQuickApply = async (job: Job) => {
    toast.info("Preparing your application...", {
      description: "Generating documents, creating PDFs, and preparing application package"
    });

    // Get user's profile data
    const savedProfile = localStorage.getItem('userProfile');
    const profileData = savedProfile ? JSON.parse(savedProfile) : {
      fullName: "Bertin Tshisuaka",
      email: "bertintshisuaka25@gmail.com",
      phone: "(678) 979-6811",
      category: job.category,
      experience: "Versatile engineer with dual expertise in Electromechanical Engineering and Software Engineering. 8+ years as Maintenance Engineer across multiple companies (electrical systems, PLC programming, troubleshooting, preventive maintenance). Founder of Divalaser Software Solutions with 10+ full-stack applications built for DRC market. Currently freelance Full Stack Developer at Absolute Software.",
      skills: "MERN Stack (MongoDB, Express.js, React, Node.js), JavaScript, TypeScript, Python, PLC Programming (Siemens, Allen-Bradley), Electrical Systems, AWS, Docker, QA Testing, Troubleshooting, Preventive Maintenance, Full Stack Development"
    };

    // Generate all three documents
    const savedDocs = localStorage.getItem('editedDocuments');
    const docs = savedDocs ? JSON.parse(savedDocs) : {};
    
    if (!docs[job.id]) {
      docs[job.id] = {
        resume: generateTailoredResume(profileData, job),
        coverLetter: generateCoverLetter(profileData, job),
        recommendation: generateRecommendationLetter(profileData, job)
      };
      localStorage.setItem('editedDocuments', JSON.stringify(docs));
    }

    // Track the application if not already tracked
    if (!isJobTracked(job.id)) {
      const newApp: ApplicationStatus = {
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        status: 'applied',
        appliedDate: new Date().toISOString().split('T')[0],
        notes: 'Quick Apply - All documents generated',
        reminderSet: false
      };
      const updatedApps = [...trackedApplications, newApp];
      setTrackedApplications(updatedApps);
      localStorage.setItem('applications', JSON.stringify(updatedApps));
    }

    // Import libraries dynamically
    const { jsPDF } = await import('jspdf');
    const JSZip = (await import('jszip')).default;

    // Create PDFs from markdown documents
    const createPDF = (content: string, title: string) => {
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const maxWidth = pageWidth - 2 * margin;
      
      // Split content into lines
      const lines = content.split('\n');
      let y = margin;
      
      lines.forEach((line) => {
        // Handle different markdown styles
        if (line.startsWith('# ')) {
          pdf.setFontSize(18);
          pdf.setFont('helvetica', 'bold');
          line = line.substring(2);
        } else if (line.startsWith('## ')) {
          pdf.setFontSize(14);
          pdf.setFont('helvetica', 'bold');
          line = line.substring(3);
        } else if (line.startsWith('### ')) {
          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          line = line.substring(4);
        } else if (line.startsWith('**') && line.endsWith('**')) {
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'bold');
          line = line.substring(2, line.length - 2);
        } else {
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
        }
        
        // Wrap text
        const wrappedLines = pdf.splitTextToSize(line, maxWidth);
        wrappedLines.forEach((wrappedLine: string) => {
          if (y + 10 > pageHeight - margin) {
            pdf.addPage();
            y = margin;
          }
          pdf.text(wrappedLine, margin, y);
          y += 7;
        });
      });
      
      return pdf;
    };

    // Generate PDFs
    const resumePDF = createPDF(docs[job.id].resume, 'Resume');
    const coverLetterPDF = createPDF(docs[job.id].coverLetter, 'Cover Letter');
    const recommendationPDF = createPDF(docs[job.id].recommendation, 'Recommendation');

    // Create ZIP file
    const zip = new JSZip();
    zip.file(`${job.company}_Resume.pdf`, resumePDF.output('blob'));
    zip.file(`${job.company}_CoverLetter.pdf`, coverLetterPDF.output('blob'));
    zip.file(`${job.company}_Recommendation.pdf`, recommendationPDF.output('blob'));
    
    // Generate and download ZIP
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const zipUrl = URL.createObjectURL(zipBlob);
    const zipLink = document.createElement('a');
    zipLink.href = zipUrl;
    zipLink.download = `${job.company}_Application_Package.zip`;
    zipLink.click();
    URL.revokeObjectURL(zipUrl);

    // Copy application email to clipboard
    const emailTemplate = `Subject: Application for ${job.title} Position

Dear Hiring Manager,

I am writing to express my strong interest in the ${job.title} position at ${job.company}. Please find attached my resume, cover letter, and recommendation letter for your review.

I am excited about the opportunity to contribute to your team and would welcome the chance to discuss how my experience and skills align with your needs.

Thank you for your consideration.

Best regards,
${profileData.fullName}
${profileData.email}
${profileData.phone}`;

    try {
      // Try modern clipboard API first
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailTemplate);
        toast.success("Email template copied!", {
          description: "Application email copied to clipboard"
        });
      } else {
        // Fallback method for older browsers or restricted contexts
        const textArea = document.createElement('textarea');
        textArea.value = emailTemplate;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
          toast.success("Email template copied!", {
            description: "Application email copied to clipboard"
          });
        } catch (err) {
          toast.info("Please copy manually", {
            description: "Clipboard access denied. Email template is displayed below."
          });
          console.log('Email template:', emailTemplate);
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error('Failed to copy email:', err);
      toast.info("Clipboard access denied", {
        description: "Please check browser permissions or copy the email template manually from console."
      });
    }

    // Open company application page in new tab
    if (job.applyUrl) {
      window.open(job.applyUrl, '_blank');
    }

    toast.success("Application Package Ready!", {
      description: "ZIP downloaded, email copied, and application page opened!",
      duration: 6000
    });

    // Open document viewer to show generated documents
    job.resumeMarkdown = docs[job.id].resume;
    job.coverLetterMarkdown = docs[job.id].coverLetter;
    job.recommendationMarkdown = docs[job.id].recommendation;
    setSelectedJob(job);
    setShowDocumentViewer(true);
  };

  const handleViewDocuments = async (job: Job) => {
    toast.info("Generating tailored documents...", {
      description: "Creating resume, cover letter, and recommendation"
    });

    // Get user's profile data from localStorage or use defaults
    const savedProfile = localStorage.getItem('userProfile');
    const profileData = savedProfile ? JSON.parse(savedProfile) : {
      fullName: "Bertin Tshisuaka",
      email: "bertintshisuaka25@gmail.com",
      phone: "(678) 979-6811",
      category: job.category,
      experience: "Versatile engineer with dual expertise in Electromechanical Engineering and Software Engineering. 8+ years as Maintenance Engineer across multiple companies (electrical systems, PLC programming, troubleshooting, preventive maintenance). Founder of Divalaser Software Solutions with 10+ full-stack applications built for DRC market. Currently freelance Full Stack Developer at Absolute Software.",
      skills: "MERN Stack (MongoDB, Express.js, React, Node.js), JavaScript, TypeScript, Python, PLC Programming (Siemens, Allen-Bradley), Electrical Systems, AWS, Docker, QA Testing, Troubleshooting, Preventive Maintenance, Full Stack Development"
    };

    // Check if documents already exist in localStorage
    const savedDocs = localStorage.getItem('editedDocuments');
    const docs = savedDocs ? JSON.parse(savedDocs) : {};
    
    if (docs[job.id]) {
      // Use saved documents
      job.resumeMarkdown = docs[job.id].resume;
      job.coverLetterMarkdown = docs[job.id].coverLetter;
      job.recommendationMarkdown = docs[job.id].recommendation;
    } else {
      // Generate new documents
      job.resumeMarkdown = generateTailoredResume(profileData, job);
      job.coverLetterMarkdown = generateCoverLetter(profileData, job);
      job.recommendationMarkdown = generateRecommendationLetter(profileData, job);
      
      // Save generated documents
      docs[job.id] = {
        resume: job.resumeMarkdown,
        coverLetter: job.coverLetterMarkdown,
        recommendation: job.recommendationMarkdown
      };
      localStorage.setItem('editedDocuments', JSON.stringify(docs));
    }

    toast.success("Documents ready!", {
      description: "All three documents have been tailored for this position"
    });
    
    setSelectedJob(job);
    setShowDocumentViewer(true);
  };

  const handleInterviewPrep = (job: Job) => {
    const savedProfile = localStorage.getItem('userProfile');
    const profileData = savedProfile ? JSON.parse(savedProfile) : {
      fullName: "Bertin Tshisuaka",
      email: "bertintshisuaka25@gmail.com",
      phone: "(678) 979-6811",
      experience: "Versatile engineer with dual expertise in Electromechanical Engineering and Software Engineering. 8+ years as Maintenance Engineer across multiple companies (electrical systems, PLC programming, troubleshooting, preventive maintenance). Founder of Divalaser Software Solutions with 10+ full-stack applications built for DRC market. Currently freelance Full Stack Developer at Absolute Software.",
      skills: "MERN Stack (MongoDB, Express.js, React, Node.js), JavaScript, TypeScript, Python, PLC Programming (Siemens, Allen-Bradley), Electrical Systems, AWS, Docker, QA Testing, Troubleshooting, Preventive Maintenance, Full Stack Development"
    };

    const prepData = generateInterviewPrep(job, profileData);
    setInterviewPrepData(prepData);
    setSelectedJob(job);
    setShowInterviewPrep(true);

    toast.success("Interview prep ready!", {
      description: "Generated company-specific questions and answers"
    });
  };

  const handleAddNotes = (job: Job) => {
    setSelectedNotesJob(job);
    setShowNotesModal(true);
  };

  const handleCloseTracker = () => {
    setShowApplicationTracker(false);
    setSelectedJob(null);
    // Reload tracked applications
    const stored = localStorage.getItem('applications');
    if (stored) {
      setTrackedApplications(JSON.parse(stored));
    }
  };

  const isJobTracked = (jobId: number) => {
    return trackedApplications.some(app => app.jobId === jobId);
  };

  const getTrackedStatus = (jobId: number) => {
    const app = trackedApplications.find(a => a.jobId === jobId);
    return app?.status;
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    fetch("/jobs.json")
      .then((response) => response.json())
      .then((data) => {
        const jobsWithArchive = data.map((job: Job) => ({ ...job, archived: false }));
        setJobs(jobsWithArchive);
        setFilteredJobs(jobsWithArchive);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading jobs:", error);
        setLoading(false);
      });
    
    // Load tracked applications
    const stored = localStorage.getItem('applications');
    if (stored) {
      setTrackedApplications(JSON.parse(stored));
    }

    // Handle job import from Chrome extension
    const urlParams = new URLSearchParams(window.location.search);
    const importData = urlParams.get('import');
    if (importData) {
      try {
        const importedJob = JSON.parse(decodeURIComponent(importData));
        
        // Show success toast
        toast.success("Job imported from " + importedJob.source, {
          description: `${importedJob.title} at ${importedJob.company}`,
          duration: 5000
        });

        // Store imported job in localStorage for manual review
        const existingImports = localStorage.getItem('importedJobs');
        const imports = existingImports ? JSON.parse(existingImports) : [];
        imports.push({
          ...importedJob,
          importedAt: new Date().toISOString()
        });
        localStorage.setItem('importedJobs', JSON.stringify(imports));

        // Clear URL parameter
        window.history.replaceState({}, document.title, window.location.pathname);
      } catch (error) {
        console.error('Error importing job:', error);
        toast.error("Failed to import job", {
          description: "Please try again or contact support"
        });
      }
    }
  }, []);

  useEffect(() => {
    let filtered = jobs;

    // Filter archived
    if (!showArchived) {
      filtered = filtered.filter(job => !job.archived);
    } else {
      filtered = filtered.filter(job => job.archived);
    }

    // Search by Job ID or keywords
    if (searchTerm) {
      const numericSearch = parseInt(searchTerm);
      if (!isNaN(numericSearch)) {
        filtered = filtered.filter((job) => job.id === numericSearch);
      } else {
        filtered = filtered.filter(
          (job) =>
            job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((job) => job.category === categoryFilter);
    }

    if (jobTypeFilter !== "all") {
      filtered = filtered.filter((job) => job.type === jobTypeFilter);
    }

    if (locationFilter !== "all") {
      filtered = filtered.filter((job) => job.location.toLowerCase() === locationFilter.toLowerCase());
    }

    setFilteredJobs(filtered);
  }, [searchTerm, categoryFilter, jobTypeFilter, locationFilter, jobs, showArchived]);

  // Helper function to check if job was recently added (last 7 days)
  const isRecentlyAdded = (jobId: number): boolean => {
    // Jobs with ID > 105 are recently added (after initial 105 jobs)
    return jobId > 105;
  };

  // Helper function to highlight search terms in text
  const highlightText = (text: string, highlight: string): React.ReactNode => {
    if (!highlight.trim()) {
      return <>{text}</>;
    }
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, index) => 
          regex.test(part) ? (
            <mark key={index} className="bg-yellow-300 px-1 rounded">
              {part}
            </mark>
          ) : (
            <span key={index}>{part}</span>
          )
        )}
      </>
    );
  };

  const archivedCount = jobs.filter(j => j.archived).length;
  const activeCount = jobs.filter(j => !j.archived).length;

  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      {/* Audio element */}
      <audio ref={audioRef} src="/divalaser_welcome.wav" onEnded={() => setIsPlaying(false)} />

      {/* Header */}
      <header className="bg-[#f5f1e8] border-b-4 border-yellow-400 sticky top-0 z-50 shadow-lg">
        <div className="container py-6">
          <div className="flex flex-col items-center gap-4">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-black tracking-wide">
                DIVALASER SOFTWARE SOLUTIONS
              </h1>
              <p className="text-gray-600 text-sm mt-1">Tech Job Portal</p>
            </div>
            
            {/* Audio Player */}
            <div className="flex items-center gap-3 bg-yellow-400/20 px-4 py-2 rounded-lg border border-yellow-400">
              <Volume2 className="w-5 h-5 text-black" />
              <Button
                size="sm"
                onClick={toggleAudio}
                className="bg-red-500 text-white hover:bg-red-600 border-2 border-red-700"
              >
                {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                {isPlaying ? "Pause" : "Play"} AI Agent
              </Button>
              <span className="text-gray-700 text-sm">3-min Portal Overview</span>
            </div>
            
            <div className="flex items-center gap-3 mt-2 flex-wrap justify-center">
              <Button asChild size="sm" className="bg-blue-500 text-white hover:bg-blue-600 border-2 border-blue-700">
                <Link href="/resume-builder">
                  <FileText className="w-4 h-4 mr-2" />
                  Build Resume
                </Link>
              </Button>
              <Button asChild size="sm" className="bg-purple-500 text-white hover:bg-purple-600 border-2 border-purple-700">
                <Link href="/documents">
                  <FileText className="w-4 h-4 mr-2" />
                  All Documents
                </Link>
              </Button>
              <Button asChild size="sm" className="bg-orange-500 text-white hover:bg-orange-600 border-2 border-orange-700">
                <Link href="/archive">
                  <ArchiveIcon className="w-4 h-4 mr-2" />
                  Archive ({archivedCount})
                </Link>
              </Button>
              <Button asChild size="sm" className="bg-teal-500 text-white hover:bg-teal-600 border-2 border-teal-700">
                <Link href="/applications">
                  <ClipboardList className="w-4 h-4 mr-2" />
                  My Applications
                </Link>
              </Button>
              <Button asChild size="sm" className="bg-pink-500 text-white hover:bg-pink-600 border-2 border-pink-700">
                <Link href="/interview-library">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Interview Library
                </Link>
              </Button>
              <Button asChild size="sm" className="bg-green-500 text-white hover:bg-green-600 border-2 border-green-700">
                <Link href="/pricing">
                  <Crown className="w-4 h-4 mr-2" />
                  Pricing
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-yellow-400 text-black hover:bg-yellow-400 hover:text-black"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your Perfect Tech Job
            </h2>
            <p className="text-xl text-black mb-8">
              122 curated opportunities • AI-powered matching based on your resume
            </p>
            <div className="bg-yellow-400 rounded-lg p-2 shadow-xl">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Search by Job ID (e.g., 61) or keywords (title, company)..."
                    value={searchTerm}
                    onChange={(e) => {
                      const value = e.target.value;
                      setSearchTerm(value);
                      
                      // Generate suggestions
                      if (value.length > 1) {
                        const suggestions = new Set<string>();
                        jobs.forEach(job => {
                          if (job.title.toLowerCase().includes(value.toLowerCase())) {
                            suggestions.add(job.title);
                          }
                          if (job.company.toLowerCase().includes(value.toLowerCase())) {
                            suggestions.add(job.company);
                          }
                        });
                        setSearchSuggestions(Array.from(suggestions).slice(0, 5));
                        setShowSuggestions(true);
                      } else {
                        setShowSuggestions(false);
                      }
                    }}
                    onFocus={() => searchTerm.length > 1 && setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    className="pl-10 h-12 text-black border-0 focus-visible:ring-0"
                  />
                  {/* Suggestions dropdown */}
                  {showSuggestions && searchSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-yellow-400 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                      {searchSuggestions.map((suggestion, idx) => (
                        <div
                          key={idx}
                          className="px-4 py-2 hover:bg-yellow-100 cursor-pointer text-black"
                          onClick={() => {
                            setSearchTerm(suggestion);
                            setShowSuggestions(false);
                          }}
                        >
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <Button className="h-12 px-8 bg-black text-white hover:bg-yellow-500 hover:text-black">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
              <div className="mt-3 text-center">
                <p className="text-sm font-medium text-gray-700">
                  Showing <span className="font-bold text-gray-600">{filteredJobs.length}</span> of <span className="font-bold text-gray-600">{activeCount}</span> jobs
                  {archivedCount > 0 && <span className="text-gray-500 ml-2">({archivedCount} archived)</span>}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <Card className="sticky top-24 bg-blue-50 border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Category</label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[400px] overflow-y-auto">
                      <SelectItem value="all">All Categories</SelectItem>
                      
                      {/* Specific Job Types */}
                      <SelectItem value="Software Engineer">Software Engineer</SelectItem>
                      <SelectItem value="Full Stack Developer">Full Stack Developer</SelectItem>
                      <SelectItem value="QA Engineer">QA Engineer</SelectItem>
                      <SelectItem value="DevOps Engineer">DevOps Engineer</SelectItem>
                      <SelectItem value="Data Scientist">Data Scientist</SelectItem>
                      <SelectItem value="Cloud Engineer">Cloud Engineer</SelectItem>
                      <SelectItem value="Mobile Developer">Mobile Developer</SelectItem>
                      
                      {/* DOL Standard Categories */}
                      <SelectItem value="Management Occupations">Management Occupations</SelectItem>
                      <SelectItem value="Business and Financial Operations Occupations">Business and Financial Operations</SelectItem>
                      <SelectItem value="Computer and Mathematical Occupations">Computer and Mathematical</SelectItem>
                      <SelectItem value="Architecture and Engineering Occupations">Architecture and Engineering</SelectItem>
                      <SelectItem value="Life, Physical, and Social Science Occupations">Life, Physical, and Social Science</SelectItem>
                      <SelectItem value="Community and Social Service Occupations">Community and Social Service</SelectItem>
                      <SelectItem value="Legal Occupations">Legal Occupations</SelectItem>
                      <SelectItem value="Educational Instruction and Library Occupations">Educational Instruction and Library</SelectItem>
                      <SelectItem value="Arts, Design, Entertainment, Sports, and Media Occupations">Arts, Design, Entertainment, Sports, and Media</SelectItem>
                      <SelectItem value="Healthcare Practitioners and Technical Occupations">Healthcare Practitioners and Technical</SelectItem>
                      <SelectItem value="Healthcare Support Occupations">Healthcare Support</SelectItem>
                      <SelectItem value="Protective Service Occupations">Protective Service</SelectItem>
                      <SelectItem value="Food Preparation and Serving Related Occupations">Food Preparation and Serving</SelectItem>
                      <SelectItem value="Building and Grounds Cleaning and Maintenance Occupations">Building and Grounds Cleaning</SelectItem>
                      <SelectItem value="Personal Care and Service Occupations">Personal Care and Service</SelectItem>
                      <SelectItem value="Sales and Related Occupations">Sales and Related</SelectItem>
                      <SelectItem value="Office and Administrative Support Occupations">Office and Administrative Support</SelectItem>
                      <SelectItem value="Farming, Fishing, and Forestry Occupations">Farming, Fishing, and Forestry</SelectItem>
                      <SelectItem value="Construction and Extraction Occupations">Construction and Extraction</SelectItem>
                      <SelectItem value="Installation, Maintenance, and Repair Occupations">Installation, Maintenance, and Repair</SelectItem>
                      <SelectItem value="Production Occupations">Production Occupations</SelectItem>
                      <SelectItem value="Transportation and Material Moving Occupations">Transportation and Material Moving</SelectItem>
                      <SelectItem value="Military Specific Occupations">Military Specific Occupations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Job Type</label>
                  <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                      <SelectItem value="Full-time, Contract to Hire">Contract to Hire</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Location Type</label>
                  <Select value={locationFilter} onValueChange={setLocationFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                      <SelectItem value="on-site">On-site</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setCategoryFilter("all");
                    setJobTypeFilter("all");
                    setLocationFilter("all");
                    setSearchTerm("");
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Job Listings */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-black">
                {filteredJobs.length} {filteredJobs.length === 1 ? "Job" : "Jobs"} Found
              </h3>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading jobs...</p>
              </div>
            ) : filteredJobs.length === 0 ? (
              <Card className="text-center py-12 bg-blue-50">
                <CardContent>
                  <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-2">No jobs found</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
                  <Button
                    onClick={() => {
                      setCategoryFilter("all");
                      setJobTypeFilter("all");
                      setLocationFilter("all");
                      setSearchTerm("");
                    }}
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <Card key={job.id} className="bg-blue-50 hover:shadow-lg transition-shadow duration-200 border-gray-200">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber-400 text-black font-bold text-sm">
                              #{job.jobNumber}
                            </span>
                            <CardTitle className="text-xl">{highlightText(job.title, searchTerm)}</CardTitle>
                            {isRecentlyAdded(job.id) && (
                              <Badge className="bg-green-500 text-white ml-2">Recently Added</Badge>
                            )}
                          </div>
                          <CardDescription className="text-base">
                            <div className="flex flex-wrap items-center gap-3 text-gray-600">
                              <span className="font-semibold text-black">{highlightText(job.company, searchTerm)}</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                              </span>
                            </div>
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3" />
                          {job.type}
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          {job.salary}
                        </Badge>
                        <Badge variant="secondary">{highlightText(job.category, searchTerm)}</Badge>
                      </div>

                      <p className="text-gray-700 leading-relaxed">{highlightText(job.description, searchTerm)}</p>

                      {job.requirements.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-black mb-2">Requirements:</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                            {job.requirements.slice(0, 3).map((req, index) => (
                              <li key={index}>{req}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {job.benefits.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-black mb-2">Benefits:</h4>
                          <div className="flex flex-wrap gap-2">
                            {job.benefits.slice(0, 5).map((benefit, index) => (
                              <Badge key={index} variant="secondary" className="bg-green-50 text-green-700">
                                {benefit}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>

                    <CardFooter className="flex flex-col gap-3">
                      <div className="w-full mb-2">
                        <Button
                          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold shadow-lg"
                          onClick={() => handleQuickApply(job)}
                        >
                          <Crown className="w-5 h-5 mr-2" />
                          Quick Apply - Generate All Documents & Track
                        </Button>
                      </div>
                      <div className="w-full mb-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-yellow-400 text-black hover:bg-yellow-400 hover:text-black"
                          onClick={() => handleViewDocuments(job)}
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          View & Edit Documents (Resume, Cover Letter, Recommendation)
                        </Button>
                      </div>
                                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full mb-2">
                        <Button
                          variant="outline"
                          className="border-purple-400 text-purple-600 hover:bg-purple-50"
                          onClick={() => handleGenerateCoverLetter(job)}
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate Cover Letter
                        </Button>
                        <Button
                          variant={isJobTracked(job.id) ? "default" : "outline"}
                          className={isJobTracked(job.id) 
                            ? "bg-green-600 hover:bg-green-700 text-black" 
                            : "border-gray-400 text-gray-600 hover:bg-blue-50"}
                          onClick={() => handleTrackApplication(job)}
                        >
                          <ClipboardList className="w-4 h-4 mr-2" />
                          {isJobTracked(job.id) ? `Tracked: ${getTrackedStatus(job.id)}` : "Track Application"}
                        </Button>
                      </div>
                      <div className="w-full mb-2">
                        <Button
                          className="w-full bg-purple-500 hover:bg-purple-600 text-black"
                          onClick={() => handleInterviewPrep(job)}
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Interview Preparation
                        </Button>
                      </div>
                      <div className="w-full mb-2">
                        <Button
                          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black"
                          onClick={() => handleAddNotes(job)}
                        >
                          <StickyNote className="w-4 h-4 mr-2" />
                          Add Notes
                        </Button>
                      </div>
                      <div className="flex gap-2 w-full mb-2">
                        <Button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                          onClick={() => {
                            if (!isJobTracked(job.id)) {
                              handleTrackApplication(job);
                            }
                            toast.success("Application Marked!", {
                              description: `You've marked ${job.title} at ${job.company} as applied`
                            });
                          }}
                          disabled={isJobTracked(job.id)}
                        >
                          {isJobTracked(job.id) ? (
                            <>
                              <ClipboardList className="w-4 h-4 mr-2" />
                              Already Applied
                            </>
                          ) : (
                            <>
                              <ClipboardList className="w-4 h-4 mr-2" />
                              Mark as Applied
                            </>
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => toggleArchive(job.id)}
                          className="border-orange-400 text-orange-600 hover:bg-orange-50"
                        >
                          <ArchiveIcon className="w-4 h-4 mr-2" />
                          {job.archived ? "Restore" : "Archive"}
                        </Button>
                      </div>
                      <div className="flex gap-2 w-full">
                        <Button 
                          asChild
                          className="flex-1 bg-[#0077B5] hover:bg-[#006399] text-white"
                        >
                          <a 
                            href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job.title + ' ' + job.company)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Search on LinkedIn
                          </a>
                        </Button>
                        <Button 
                          asChild
                          className="flex-1 bg-[#2164F3] hover:bg-[#1850CC] text-white"
                        >
                          <a 
                            href={`https://www.indeed.com/jobs?q=${encodeURIComponent(job.title + ' ' + job.company)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Search on Indeed
                          </a>
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Cover Letter Modal */}
      {selectedJob && (
        <CoverLetterModal
          isOpen={showCoverLetterModal}
          onClose={() => setShowCoverLetterModal(false)}
          coverLetter={generatedCoverLetter}
          jobTitle={selectedJob.title}
          company={selectedJob.company}
        />
      )}

      {/* Application Tracker Modal */}
      {selectedJob && (
        <ApplicationTracker
          isOpen={showApplicationTracker}
          onClose={handleCloseTracker}
          jobId={selectedJob.id}
          jobTitle={selectedJob.title}
          company={selectedJob.company}
          existingApplication={trackedApplications.find(app => app.jobId === selectedJob.id)}
        />
      )}

      {/* Document Viewer Modal */}
      {selectedJob && (
        <DocumentViewer
          isOpen={showDocumentViewer}
          onClose={() => setShowDocumentViewer(false)}
          jobId={selectedJob.id}
          jobTitle={selectedJob.title}
          company={selectedJob.company}
          resumeMarkdown={selectedJob.resumeMarkdown}
          coverLetterMarkdown={selectedJob.coverLetterMarkdown}
          recommendationMarkdown={selectedJob.recommendationMarkdown}
        />
      )}

      {/* Interview Prep Modal */}
      {selectedJob && interviewPrepData && (
        <InterviewPrep
          isOpen={showInterviewPrep}
          onClose={() => setShowInterviewPrep(false)}
          jobTitle={selectedJob.title}
          company={selectedJob.company}
          technicalQuestions={interviewPrepData.technicalQuestions}
          behavioralQuestions={interviewPrepData.behavioralQuestions}
          companySpecific={interviewPrepData.companySpecific}
          tips={interviewPrepData.tips}
          job={selectedJob}
          userProfile={(() => {
            const saved = localStorage.getItem('userProfile');
            return saved ? JSON.parse(saved) : {
              fullName: "Bertin Tshisuaka",
              email: "bertintshisuaka25@gmail.com",
              phone: "(678) 979-6811",
              experience: "Highly skilled Senior Software Engineer with 5+ years of experience in full-stack development, quality assurance, and software engineering.",
              skills: "JavaScript, TypeScript, Python, React, Node.js, AWS, Docker, Kubernetes, PostgreSQL, MongoDB"
            };
          })()}
        />
      )}

      {/* Job Notes Modal */}
      {selectedNotesJob && (
        <JobNotes
          isOpen={showNotesModal}
          onClose={() => {
            setShowNotesModal(false);
            setSelectedNotesJob(null);
          }}
          jobId={selectedNotesJob.id}
          jobTitle={selectedNotesJob.title}
          company={selectedNotesJob.company}
        />
      )}

      {/* Footer */}
      <footer className="bg-yellow-400 text-black py-8 mt-12 border-t-4 border-yellow-500">
        <div className="container">
          <div className="text-center text-gray-400 text-sm">
            <p>© 2025 DIVALASER SOFTWARE SOLUTIONS - Tech Jobs Portal</p>
            <p className="mt-2">Powered by AI • Upload your resume to find relevant jobs</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
