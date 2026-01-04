import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Download, Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

interface Job {
  id: number;
  title: string;
  company: string;
  resumeFile: string;
  coverLetterFile: string;
  recommendationLetter: string;
  tailoredFor?: string;
}

export default function Documents() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/jobs.json")
      .then((response) => response.json())
      .then((data) => {
        // Only show KABUNDI's jobs (61-82) with documents
        const kabundiJobs = data.filter((job: Job) => job.tailoredFor === "KABUNDI Tshisuaka");
        setJobs(kabundiJobs);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading jobs:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-yellow-400">
      <header className="bg-black border-b-4 border-yellow-400 sticky top-0 z-50 shadow-lg">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-black">All Documents</h1>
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
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-black mb-2">
            KABUNDI Tshisuaka's Tailored Documents
          </h2>
          <p className="text-gray-600">
            {jobs.length} jobs with customized resumes, cover letters, and recommendations
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading documents...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((job) => (
              <Card key={job.id} className="bg-blue-50 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg">Job #{job.id}</CardTitle>
                  <p className="text-sm text-gray-600">{job.title}</p>
                  <p className="text-sm text-gray-500">{job.company}</p>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => window.open(job.resumeFile, '_blank')}>
                      <Eye className="w-3 h-3 mr-1" />
                      Resume
                    </Button>
                    <Button asChild variant="ghost" size="sm">
                      <a href={job.resumeFile} download>
                        <Download className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => window.open(job.coverLetterFile, '_blank')}>
                      <Eye className="w-3 h-3 mr-1" />
                      Cover Letter
                    </Button>
                    <Button asChild variant="ghost" size="sm">
                      <a href={job.coverLetterFile} download>
                        <Download className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => window.open(job.recommendationLetter, '_blank')}>
                      <Eye className="w-3 h-3 mr-1" />
                      Recommendation
                    </Button>
                    <Button asChild variant="ghost" size="sm">
                      <a href={job.recommendationLetter} download>
                        <Download className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
