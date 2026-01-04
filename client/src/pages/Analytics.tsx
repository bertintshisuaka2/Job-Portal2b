import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ApplicationStatus } from "@/components/ApplicationTracker";
import { ArrowLeft, BarChart3, Calendar, CheckCircle2, Clock, TrendingUp, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

interface CompanyMetrics {
  company: string;
  totalApplications: number;
  applied: number;
  screening: number;
  interview: number;
  offer: number;
  rejected: number;
  accepted: number;
  successRate: number;
  avgTimeToInterview: number | null;
  responseRate: number;
}

export default function Analytics() {
  const [applications, setApplications] = useState<ApplicationStatus[]>([]);
  const [companyMetrics, setCompanyMetrics] = useState<CompanyMetrics[]>([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = () => {
    const stored = localStorage.getItem('applications');
    if (stored) {
      const apps: ApplicationStatus[] = JSON.parse(stored);
      setApplications(apps);
      calculateCompanyMetrics(apps);
    }
  };

  const calculateCompanyMetrics = (apps: ApplicationStatus[]) => {
    const companiesMap = new Map<string, ApplicationStatus[]>();
    
    // Group by company
    apps.forEach(app => {
      const existing = companiesMap.get(app.company) || [];
      existing.push(app);
      companiesMap.set(app.company, existing);
    });

    // Calculate metrics for each company
    const metrics: CompanyMetrics[] = [];
    
    companiesMap.forEach((companyApps, company) => {
      const total = companyApps.length;
      const applied = companyApps.filter(a => a.status === 'applied').length;
      const screening = companyApps.filter(a => a.status === 'screening').length;
      const interview = companyApps.filter(a => a.status === 'interview').length;
      const offer = companyApps.filter(a => a.status === 'offer').length;
      const rejected = companyApps.filter(a => a.status === 'rejected').length;
      const accepted = companyApps.filter(a => a.status === 'accepted').length;
      
      // Success rate: (offers + accepted) / total
      const successRate = ((offer + accepted) / total) * 100;
      
      // Response rate: applications that moved past "applied" / total
      const responded = total - applied;
      const responseRate = (responded / total) * 100;
      
      // Average time to interview
      const interviewApps = companyApps.filter(a => a.interviewDate && a.appliedDate);
      let avgTimeToInterview: number | null = null;
      
      if (interviewApps.length > 0) {
        const totalDays = interviewApps.reduce((sum, app) => {
          const applied = new Date(app.appliedDate).getTime();
          const interview = new Date(app.interviewDate!).getTime();
          const days = (interview - applied) / (1000 * 60 * 60 * 24);
          return sum + days;
        }, 0);
        avgTimeToInterview = Math.round(totalDays / interviewApps.length);
      }
      
      metrics.push({
        company,
        totalApplications: total,
        applied,
        screening,
        interview,
        offer,
        rejected,
        accepted,
        successRate,
        avgTimeToInterview,
        responseRate
      });
    });

    // Sort by success rate descending
    metrics.sort((a, b) => b.successRate - a.successRate);
    setCompanyMetrics(metrics);
  };

  const overallStats = {
    total: applications.length,
    successRate: applications.length > 0 
      ? ((applications.filter(a => a.status === 'offer' || a.status === 'accepted').length / applications.length) * 100).toFixed(1)
      : '0',
    responseRate: applications.length > 0
      ? ((applications.filter(a => a.status !== 'applied').length / applications.length) * 100).toFixed(1)
      : '0',
    avgTimeToInterview: (() => {
      const withInterview = applications.filter(a => a.interviewDate && a.appliedDate);
      if (withInterview.length === 0) return 'N/A';
      const totalDays = withInterview.reduce((sum, app) => {
        const applied = new Date(app.appliedDate).getTime();
        const interview = new Date(app.interviewDate!).getTime();
        return sum + ((interview - applied) / (1000 * 60 * 60 * 24));
      }, 0);
      return Math.round(totalDays / withInterview.length);
    })()
  };

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 75) return 'text-green-600';
    if (rate >= 50) return 'text-gray-700';
    if (rate >= 25) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-yellow-400">
      {/* Header */}
      <header className="bg-black text-black py-6 border-b-4 border-yellow-400">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/applications">
              <Button variant="ghost" size="sm" className="text-black hover:text-yellow-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Applications
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-black flex items-center gap-2">
                <BarChart3 className="w-8 h-8" />
                Analytics Dashboard
              </h1>
              <p className="text-gray-400 mt-1">Track your job search performance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {applications.length === 0 ? (
          <Card className="bg-yellow-500 border-yellow-600">
            <CardContent className="py-12 text-center">
              <BarChart3 className="w-16 h-16 mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Data Yet</h3>
              <p className="text-gray-500 mb-4">
                Start tracking applications to see analytics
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
            {/* Overall Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-gradient-to-br from-gray-600 to-yellow-600 text-black">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Total Applications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{overallStats.total}</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-600 to-green-700 text-black">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Success Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{overallStats.successRate}%</div>
                  <p className="text-xs mt-1 opacity-90">Offers received</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-black">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Avg Time to Interview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {typeof overallStats.avgTimeToInterview === 'number' 
                      ? `${overallStats.avgTimeToInterview}d` 
                      : overallStats.avgTimeToInterview}
                  </div>
                  <p className="text-xs mt-1 opacity-90">Days from application</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-black">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Response Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{overallStats.responseRate}%</div>
                  <p className="text-xs mt-1 opacity-90">Companies responded</p>
                </CardContent>
              </Card>
            </div>

            {/* Company Breakdown */}
            <Card className="bg-yellow-500 border-yellow-600 mb-8">
              <CardHeader>
                <CardTitle className="text-black text-2xl">Performance by Company</CardTitle>
                <CardDescription className="text-gray-400">
                  Success rates and response times for each company
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-yellow-600">
                        <th className="text-left py-3 px-4 text-black font-semibold">Company</th>
                        <th className="text-center py-3 px-4 text-black font-semibold">Applications</th>
                        <th className="text-center py-3 px-4 text-black font-semibold">Success Rate</th>
                        <th className="text-center py-3 px-4 text-black font-semibold">Response Rate</th>
                        <th className="text-center py-3 px-4 text-black font-semibold">Avg Time to Interview</th>
                        <th className="text-center py-3 px-4 text-black font-semibold">Status Breakdown</th>
                      </tr>
                    </thead>
                    <tbody>
                      {companyMetrics.map((metric) => (
                        <tr key={metric.company} className="border-b border-yellow-600 hover:bg-gray-750">
                          <td className="py-4 px-4 font-medium text-black">{metric.company}</td>
                          <td className="py-4 px-4 text-center text-gray-600">{metric.totalApplications}</td>
                          <td className="py-4 px-4 text-center">
                            <span className={`text-lg font-bold ${getSuccessRateColor(metric.successRate)}`}>
                              {metric.successRate.toFixed(0)}%
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center text-gray-600">
                            {metric.responseRate.toFixed(0)}%
                          </td>
                          <td className="py-4 px-4 text-center text-gray-600">
                            {metric.avgTimeToInterview !== null 
                              ? `${metric.avgTimeToInterview} days` 
                              : 'N/A'}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex flex-wrap gap-1 justify-center">
                              {metric.applied > 0 && (
                                <Badge className="bg-yellow-500 text-gray-700 text-xs">
                                  Applied: {metric.applied}
                                </Badge>
                              )}
                              {metric.screening > 0 && (
                                <Badge className="bg-yellow-100 text-yellow-700 text-xs">
                                  Screening: {metric.screening}
                                </Badge>
                              )}
                              {metric.interview > 0 && (
                                <Badge className="bg-purple-100 text-purple-700 text-xs">
                                  Interview: {metric.interview}
                                </Badge>
                              )}
                              {metric.offer > 0 && (
                                <Badge className="bg-green-100 text-green-700 text-xs">
                                  Offer: {metric.offer}
                                </Badge>
                              )}
                              {metric.rejected > 0 && (
                                <Badge className="bg-red-100 text-red-700 text-xs">
                                  Rejected: {metric.rejected}
                                </Badge>
                              )}
                              {metric.accepted > 0 && (
                                <Badge className="bg-emerald-100 text-emerald-700 text-xs">
                                  Accepted: {metric.accepted}
                                </Badge>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Insights */}
            <Card className="bg-yellow-500 border-yellow-600">
              <CardHeader>
                <CardTitle className="text-black text-2xl flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" />
                  Key Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {companyMetrics.length > 0 && (
                    <>
                      <div className="bg-green-900/30 border border-green-700 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          Best Performing Company
                        </h4>
                        <p className="text-gray-600">
                          <strong>{companyMetrics[0].company}</strong> has the highest success rate at{' '}
                          <strong>{companyMetrics[0].successRate.toFixed(0)}%</strong>
                          {companyMetrics[0].avgTimeToInterview && (
                            <> with an average of <strong>{companyMetrics[0].avgTimeToInterview} days</strong> to interview</>
                          )}
                        </p>
                      </div>

                      {companyMetrics.find(m => m.avgTimeToInterview !== null && m.avgTimeToInterview < 7) && (
                        <div className="bg-yellow-400/30 border border-yellow-600 p-4 rounded-lg">
                          <h4 className="font-semibold text-gray-400 mb-2 flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            Fastest Responders
                          </h4>
                          <p className="text-gray-600">
                            {companyMetrics
                              .filter(m => m.avgTimeToInterview !== null && m.avgTimeToInterview < 7)
                              .map(m => m.company)
                              .join(', ')}{' '}
                            typically schedule interviews within a week
                          </p>
                        </div>
                      )}

                      {applications.filter(a => a.status === 'rejected').length > 0 && (
                        <div className="bg-yellow-900/30 border border-yellow-700 p-4 rounded-lg">
                          <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                            <XCircle className="w-5 h-5" />
                            Areas for Improvement
                          </h4>
                          <p className="text-gray-600">
                            {applications.filter(a => a.status === 'rejected').length} applications were rejected.
                            Consider tailoring your resume and cover letters more specifically to each role.
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}
