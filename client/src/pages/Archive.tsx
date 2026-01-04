import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Archive as ArchiveIcon, ArrowLeft, RefreshCw, Trash2, BarChart3, TrendingDown, Calendar, Briefcase } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  category: string;
  jobNumber: number;
  tailoredFor?: string;
  archived?: boolean;
  archivedDate?: string;
}

export default function Archive() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJobs, setSelectedJobs] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/jobs.json")
      .then((response) => response.json())
      .then((data) => {
        // Load archived state from localStorage
        const archivedState = localStorage.getItem('archivedJobs');
        const archivedIds = archivedState ? JSON.parse(archivedState) : [];
        
        const jobsWithArchive = data.map((job: Job) => ({
          ...job,
          archived: archivedIds.includes(job.id),
          archivedDate: archivedIds.includes(job.id) ? new Date().toISOString() : undefined
        }));
        setJobs(jobsWithArchive);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading jobs:", error);
        setLoading(false);
      });
  }, []);

  const archivedJobs = jobs.filter(j => j.archived);

  // Statistics
  const totalArchived = archivedJobs.length;
  const archivedByCategory = archivedJobs.reduce((acc, job) => {
    acc[job.category] = (acc[job.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const archivedByType = archivedJobs.reduce((acc, job) => {
    acc[job.type] = (acc[job.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const archivedThisWeek = archivedJobs.filter(job => {
    if (!job.archivedDate) return false;
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(job.archivedDate) > weekAgo;
  }).length;

  const toggleSelection = (jobId: number) => {
    setSelectedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const selectAll = () => {
    if (selectedJobs.length === archivedJobs.length) {
      setSelectedJobs([]);
    } else {
      setSelectedJobs(archivedJobs.map(j => j.id));
    }
  };

  const restoreSelected = () => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        selectedJobs.includes(job.id) ? { ...job, archived: false } : job
      )
    );
    
    // Update localStorage
    const archivedIds = jobs
      .filter(j => j.archived && !selectedJobs.includes(j.id))
      .map(j => j.id);
    localStorage.setItem('archivedJobs', JSON.stringify(archivedIds));
    
    setSelectedJobs([]);
  };

  const deleteSelected = () => {
    if (confirm(`Delete ${selectedJobs.length} archived job(s) permanently?`)) {
      setJobs(prevJobs => prevJobs.filter(job => !selectedJobs.includes(job.id)));
      
      // Update localStorage
      const archivedIds = jobs
        .filter(j => j.archived && !selectedJobs.includes(j.id))
        .map(j => j.id);
      localStorage.setItem('archivedJobs', JSON.stringify(archivedIds));
      
      setSelectedJobs([]);
    }
  };

  const restoreJob = (jobId: number) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId ? { ...job, archived: false } : job
      )
    );
    
    // Update localStorage
    const archivedIds = jobs.filter(j => j.archived && j.id !== jobId).map(j => j.id);
    localStorage.setItem('archivedJobs', JSON.stringify(archivedIds));
  };

  return (
    <div className="min-h-screen bg-yellow-400">
      <header className="bg-black border-b-4 border-yellow-400 sticky top-0 z-50 shadow-lg">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-black flex items-center gap-3">
                <ArchiveIcon className="w-8 h-8" />
                Archived Jobs Dashboard
              </h1>
              <p className="text-yellow-200 text-sm mt-1">{totalArchived} jobs in archive</p>
            </div>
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
        {/* Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-yellow-500 border-yellow-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <ArchiveIcon className="w-4 h-4" />
                Total Archived
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-black">{totalArchived}</div>
              <p className="text-xs text-gray-500 mt-1">All time</p>
            </CardContent>
          </Card>

          <Card className="bg-yellow-500 border-yellow-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-400">{archivedThisWeek}</div>
              <p className="text-xs text-gray-500 mt-1">Last 7 days</p>
            </CardContent>
          </Card>

          <Card className="bg-yellow-500 border-yellow-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Top Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-green-400">
                {Object.keys(archivedByCategory).length > 0
                  ? Object.entries(archivedByCategory).sort((a, b) => b[1] - a[1])[0][0]
                  : "N/A"}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {Object.keys(archivedByCategory).length > 0
                  ? `${Object.entries(archivedByCategory).sort((a, b) => b[1] - a[1])[0][1]} jobs`
                  : "No data"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-yellow-500 border-yellow-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <TrendingDown className="w-4 h-4" />
                Archive Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">
                {jobs.length > 0 ? Math.round((totalArchived / jobs.length) * 100) : 0}%
              </div>
              <p className="text-xs text-gray-500 mt-1">Of total jobs</p>
            </CardContent>
          </Card>
        </div>

        {/* Category Breakdown */}
        <Card className="bg-yellow-500 border-yellow-600 mb-8">
          <CardHeader>
            <CardTitle className="text-black flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Archive Breakdown
            </CardTitle>
            <CardDescription className="text-gray-400">Jobs archived by category and type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-3">By Category</h3>
                <div className="space-y-2">
                  {Object.entries(archivedByCategory)
                    .sort((a, b) => b[1] - a[1])
                    .map(([category, count]) => (
                      <div key={category} className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">{category}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-yellow-600 rounded-full h-2">
                            <div
                              className="bg-yellow-400 h-2 rounded-full"
                              style={{ width: `${(count / totalArchived) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-black w-8 text-right">{count}</span>
                        </div>
                      </div>
                    ))}
                  {Object.keys(archivedByCategory).length === 0 && (
                    <p className="text-sm text-gray-500">No archived jobs yet</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-3">By Job Type</h3>
                <div className="space-y-2">
                  {Object.entries(archivedByType)
                    .sort((a, b) => b[1] - a[1])
                    .map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">{type}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-yellow-600 rounded-full h-2">
                            <div
                              className="bg-gray-400 h-2 rounded-full"
                              style={{ width: `${(count / totalArchived) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-400 w-8 text-right">{count}</span>
                        </div>
                      </div>
                    ))}
                  {Object.keys(archivedByType).length === 0 && (
                    <p className="text-sm text-gray-500">No archived jobs yet</p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bulk Actions */}
        {archivedJobs.length > 0 && (
          <Card className="bg-yellow-500 border-yellow-600 mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="select-all"
                    checked={selectedJobs.length === archivedJobs.length}
                    onCheckedChange={selectAll}
                  />
                  <label htmlFor="select-all" className="text-sm text-gray-600 cursor-pointer">
                    Select All ({selectedJobs.length} selected)
                  </label>
                </div>

                {selectedJobs.length > 0 && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={restoreSelected}
                      className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Restore Selected ({selectedJobs.length})
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={deleteSelected}
                      className="border-red-400 text-red-400 hover:bg-red-400 hover:text-black"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Selected ({selectedJobs.length})
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Archived Jobs List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Loading archived jobs...</p>
          </div>
        ) : archivedJobs.length === 0 ? (
          <Card className="bg-yellow-500 border-yellow-600">
            <CardContent className="py-12 text-center">
              <ArchiveIcon className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Archived Jobs</h3>
              <p className="text-gray-500 mb-4">Jobs you archive will appear here</p>
              <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-500">
                <Link href="/">Browse Jobs</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {archivedJobs.map((job) => (
              <Card key={job.id} className="bg-yellow-500 border-yellow-600 hover:border-yellow-400 transition-colors">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={selectedJobs.includes(job.id)}
                      onCheckedChange={() => toggleSelection(job.id)}
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl text-black">{job.title}</CardTitle>
                          <CardDescription className="text-gray-400 mt-1">{job.company}</CardDescription>
                        </div>
                        {job.tailoredFor && (
                          <Badge className="bg-red-100 text-red-700">
                            Job #{job.id}
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          📍 {job.location}
                        </span>
                        <span>•</span>
                        <span>{job.type}</span>
                        <span>•</span>
                        <span>{job.category}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => restoreJob(job.id)}
                      className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Restore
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
