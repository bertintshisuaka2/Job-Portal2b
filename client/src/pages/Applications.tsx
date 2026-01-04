import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ApplicationTracker, { ApplicationStatus } from "@/components/ApplicationTracker";
import { ArrowLeft, Bell, Calendar, CheckCircle2, Clock, Edit2, FileText, XCircle, BarChart3 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

export default function Applications() {
  const [applications, setApplications] = useState<ApplicationStatus[]>([]);
  const [selectedApp, setSelectedApp] = useState<ApplicationStatus | null>(null);
  const [showTracker, setShowTracker] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = () => {
    const stored = localStorage.getItem('applications');
    if (stored) {
      const apps = JSON.parse(stored);
      // Sort by applied date (newest first)
      apps.sort((a: ApplicationStatus, b: ApplicationStatus) => 
        new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()
      );
      setApplications(apps);
    }
  };

  const handleEdit = (app: ApplicationStatus) => {
    setSelectedApp(app);
    setShowTracker(true);
  };

  const handleCloseTracker = () => {
    setShowTracker(false);
    setSelectedApp(null);
    loadApplications(); // Reload to get updates
  };

  const getStatusColor = (status: ApplicationStatus['status']) => {
    switch (status) {
      case 'applied': return 'bg-yellow-500 text-gray-700';
      case 'screening': return 'bg-yellow-100 text-yellow-700';
      case 'interview': return 'bg-purple-100 text-purple-700';
      case 'offer': return 'bg-green-100 text-green-700';
      case 'rejected': return 'bg-red-100 text-red-700';
      case 'accepted': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-yellow-500 text-gray-700';
    }
  };

  const getStatusIcon = (status: ApplicationStatus['status']) => {
    switch (status) {
      case 'applied': return <CheckCircle2 className="w-4 h-4" />;
      case 'screening': return <Clock className="w-4 h-4" />;
      case 'interview': return <Calendar className="w-4 h-4" />;
      case 'offer': return <CheckCircle2 className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      case 'accepted': return <CheckCircle2 className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const filteredApplications = filterStatus === 'all' 
    ? applications 
    : applications.filter(app => app.status === filterStatus);

  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === 'applied').length,
    screening: applications.filter(a => a.status === 'screening').length,
    interview: applications.filter(a => a.status === 'interview').length,
    offer: applications.filter(a => a.status === 'offer').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
    accepted: applications.filter(a => a.status === 'accepted').length,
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
              <h1 className="text-3xl font-bold text-black">Application Tracker</h1>
              <p className="text-gray-400 mt-1">Track and manage your job applications</p>
            </div>
          </div>
          <Link href="/analytics">
            <Button variant="outline" size="sm" className="border-yellow-400 text-black hover:bg-yellow-400 hover:text-black">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
          </Link>
        </div>
      </header>

      <main className="container py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterStatus('all')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterStatus('applied')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Applied</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600">{stats.applied}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterStatus('screening')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Screening</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-700">{stats.screening}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterStatus('interview')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-600">Interview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats.interview}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterStatus('offer')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-600">Offer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.offer}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterStatus('rejected')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-600">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setFilterStatus('accepted')}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-emerald-600">Accepted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">{stats.accepted}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Info */}
        {filterStatus !== 'all' && (
          <div className="mb-4 flex items-center gap-2">
            <p className="text-gray-600">
              Showing: <Badge className={getStatusColor(filterStatus as ApplicationStatus['status'])}>
                {filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)}
              </Badge>
            </p>
            <Button variant="ghost" size="sm" onClick={() => setFilterStatus('all')} className="text-black">
              Clear Filter
            </Button>
          </div>
        )}

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <Card className="bg-yellow-500 border-yellow-600">
            <CardContent className="py-12 text-center">
              <FileText className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {filterStatus === 'all' ? 'No Applications Tracked' : `No ${filterStatus} Applications`}
              </h3>
              <p className="text-gray-500 mb-4">
                {filterStatus === 'all' 
                  ? 'Start tracking your applications from the job listings page'
                  : 'No applications with this status yet'}
              </p>
              <Link href="/">
                <Button className="bg-yellow-400 text-black hover:bg-yellow-500">
                  Browse Jobs
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredApplications.map((app) => (
              <Card key={app.jobId} className="bg-yellow-500 border-yellow-600 hover:border-yellow-400 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-black">{app.jobTitle}</CardTitle>
                      <CardDescription className="text-gray-400 mt-1">{app.company}</CardDescription>
                    </div>
                    <Badge className={`${getStatusColor(app.status)} flex items-center gap-1`}>
                      {getStatusIcon(app.status)}
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>Applied: {new Date(app.appliedDate).toLocaleDateString()}</span>
                    </div>
                    {app.interviewDate && (
                      <div className="flex items-center gap-2 text-sm text-purple-400">
                        <Calendar className="w-4 h-4" />
                        <span>Interview: {new Date(app.interviewDate).toLocaleDateString()}</span>
                      </div>
                    )}
                    {app.followUpDate && (
                      <div className="flex items-center gap-2 text-sm text-black">
                        <Bell className="w-4 h-4" />
                        <span>Follow-up: {new Date(app.followUpDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>

                  {app.notes && (
                    <div className="bg-yellow-400 p-3 rounded border border-yellow-600 mb-4">
                      <p className="text-sm text-gray-600">{app.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(app)}
                      className="border-yellow-400 text-black hover:bg-yellow-400 hover:text-black"
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit Status
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Application Tracker Modal */}
      {selectedApp && (
        <ApplicationTracker
          isOpen={showTracker}
          onClose={handleCloseTracker}
          jobId={selectedApp.jobId}
          jobTitle={selectedApp.jobTitle}
          company={selectedApp.company}
          existingApplication={selectedApp}
        />
      )}
    </div>
  );
}
