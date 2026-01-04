import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ExternalLink, Trash2, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

interface ImportedJob {
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  applyUrl: string;
  category: string;
  source: string;
  importedAt: string;
}

export default function ImportedJobs() {
  const [importedJobs, setImportedJobs] = useState<ImportedJob[]>([]);

  useEffect(() => {
    loadImportedJobs();
  }, []);

  const loadImportedJobs = () => {
    const stored = localStorage.getItem('importedJobs');
    if (stored) {
      const jobs = JSON.parse(stored);
      // Sort by imported date (newest first)
      jobs.sort((a: ImportedJob, b: ImportedJob) => 
        new Date(b.importedAt).getTime() - new Date(a.importedAt).getTime()
      );
      setImportedJobs(jobs);
    }
  };

  const handleDelete = (index: number) => {
    const updated = importedJobs.filter((_, i) => i !== index);
    setImportedJobs(updated);
    localStorage.setItem('importedJobs', JSON.stringify(updated));
    toast.success("Job removed from imported list");
  };

  const handleClearAll = () => {
    if (confirm("Are you sure you want to clear all imported jobs?")) {
      setImportedJobs([]);
      localStorage.removeItem('importedJobs');
      toast.success("All imported jobs cleared");
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(importedJobs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `imported-jobs-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Jobs exported successfully");
  };

  return (
    <div className="min-h-screen bg-yellow-400">
      {/* Header */}
      <header className="bg-black text-black py-6 border-b-4 border-yellow-400">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-black hover:text-yellow-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Jobs
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-black">Imported Jobs</h1>
              <p className="text-gray-400 mt-1">Jobs imported from LinkedIn & Indeed via Chrome Extension</p>
            </div>
          </div>
          {importedJobs.length > 0 && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
                className="border-yellow-400 text-black hover:bg-yellow-400 hover:text-black"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearAll}
                className="border-red-400 text-red-400 hover:bg-red-400 hover:text-black"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            </div>
          )}
        </div>
      </header>

      <main className="container py-8">
        {importedJobs.length === 0 ? (
          <Card className="bg-yellow-500 border-yellow-600">
            <CardContent className="py-12 text-center">
              <ExternalLink className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No Imported Jobs Yet
              </h3>
              <p className="text-gray-500 mb-4">
                Use the DIVALASER Job Importer Chrome extension to import jobs from LinkedIn and Indeed
              </p>
              <Link href="/">
                <Button className="bg-yellow-400 text-black hover:bg-yellow-500">
                  Browse Jobs
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                <span className="text-black font-bold">{importedJobs.length}</span> job{importedJobs.length !== 1 ? 's' : ''} imported
              </p>
            </div>

            <div className="grid gap-4">
              {importedJobs.map((job, index) => (
                <Card key={index} className="bg-yellow-500 border-yellow-600 hover:border-yellow-400 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl text-black">{job.title}</CardTitle>
                        <CardDescription className="text-gray-400 mt-1">{job.company}</CardDescription>
                      </div>
                      <Badge className="bg-yellow-500 text-gray-700">
                        {job.source}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-sm text-gray-400">
                        <span className="text-black font-medium">Location:</span> {job.location}
                      </div>
                      <div className="text-sm text-gray-400">
                        <span className="text-black font-medium">Type:</span> {job.type}
                      </div>
                      <div className="text-sm text-gray-400">
                        <span className="text-black font-medium">Salary:</span> {job.salary}
                      </div>
                    </div>

                    <div className="bg-yellow-400 p-3 rounded border border-yellow-600 mb-4">
                      <p className="text-sm text-gray-600 line-clamp-3">{job.description}</p>
                    </div>

                    <div className="text-xs text-gray-500 mb-4">
                      Imported: {new Date(job.importedAt).toLocaleString()}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(job.applyUrl, '_blank')}
                        className="border-yellow-400 text-black hover:bg-yellow-400 hover:text-black"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Original
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(index)}
                        className="border-red-400 text-red-400 hover:bg-red-400 hover:text-black"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
