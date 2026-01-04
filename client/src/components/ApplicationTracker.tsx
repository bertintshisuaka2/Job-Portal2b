import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Bell, Calendar, CheckCircle2, Clock, Edit2, FileText, Trash2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export interface ApplicationStatus {
  jobId: number;
  jobTitle: string;
  company: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' | 'accepted';
  appliedDate: string;
  interviewDate?: string;
  followUpDate?: string;
  notes: string;
  reminderSet: boolean;
}

interface ApplicationTrackerProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: number;
  jobTitle: string;
  company: string;
  existingApplication?: ApplicationStatus;
}

export default function ApplicationTracker({
  isOpen,
  onClose,
  jobId,
  jobTitle,
  company,
  existingApplication
}: ApplicationTrackerProps) {
  const [status, setStatus] = useState<ApplicationStatus['status']>('applied');
  const [appliedDate, setAppliedDate] = useState('');
  const [interviewDate, setInterviewDate] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [notes, setNotes] = useState('');
  const [reminderSet, setReminderSet] = useState(false);

  useEffect(() => {
    if (existingApplication) {
      setStatus(existingApplication.status);
      setAppliedDate(existingApplication.appliedDate);
      setInterviewDate(existingApplication.interviewDate || '');
      setFollowUpDate(existingApplication.followUpDate || '');
      setNotes(existingApplication.notes);
      setReminderSet(existingApplication.reminderSet);
    } else {
      // Set default applied date to today
      const today = new Date().toISOString().split('T')[0];
      setAppliedDate(today);
    }
  }, [existingApplication, isOpen]);

  const handleSave = () => {
    const application: ApplicationStatus = {
      jobId,
      jobTitle,
      company,
      status,
      appliedDate,
      interviewDate: interviewDate || undefined,
      followUpDate: followUpDate || undefined,
      notes,
      reminderSet
    };

    // Save to localStorage
    const applications = JSON.parse(localStorage.getItem('applications') || '[]');
    const existingIndex = applications.findIndex((app: ApplicationStatus) => app.jobId === jobId);
    
    if (existingIndex >= 0) {
      applications[existingIndex] = application;
      toast.success("Application updated!", {
        description: `Status: ${status}`
      });
    } else {
      applications.push(application);
      toast.success("Application tracked!", {
        description: `Added to your applications`
      });
    }

    localStorage.setItem('applications', JSON.stringify(applications));
    
    // Set reminder if requested
    if (reminderSet && followUpDate) {
      toast.info("Reminder set!", {
        description: `Follow-up reminder for ${followUpDate}`
      });
    }

    onClose();
  };

  const handleDelete = () => {
    if (confirm(`Remove ${jobTitle} from tracked applications?`)) {
      const applications = JSON.parse(localStorage.getItem('applications') || '[]');
      const filtered = applications.filter((app: ApplicationStatus) => app.jobId !== jobId);
      localStorage.setItem('applications', JSON.stringify(filtered));
      
      toast.success("Application removed", {
        description: "Removed from tracking"
      });
      
      onClose();
    }
  };

  const getStatusColor = (s: ApplicationStatus['status']) => {
    switch (s) {
      case 'applied': return 'bg-yellow-500 text-gray-700';
      case 'screening': return 'bg-yellow-100 text-yellow-700';
      case 'interview': return 'bg-purple-100 text-purple-700';
      case 'offer': return 'bg-green-100 text-green-700';
      case 'rejected': return 'bg-red-100 text-red-700';
      case 'accepted': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-yellow-500 text-gray-700';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Track Application: {jobTitle}
          </DialogTitle>
          <DialogDescription>
            {company} - Keep track of your application progress
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="status">Application Status</Label>
            <Select value={status} onValueChange={(value) => setStatus(value as ApplicationStatus['status'])}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="applied">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Applied
                  </div>
                </SelectItem>
                <SelectItem value="screening">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Screening
                  </div>
                </SelectItem>
                <SelectItem value="interview">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Interview Scheduled
                  </div>
                </SelectItem>
                <SelectItem value="offer">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Offer Received
                  </div>
                </SelectItem>
                <SelectItem value="rejected">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4" />
                    Rejected
                  </div>
                </SelectItem>
                <SelectItem value="accepted">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Offer Accepted
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="appliedDate">Applied Date</Label>
              <Input
                id="appliedDate"
                type="date"
                value={appliedDate}
                onChange={(e) => setAppliedDate(e.target.value)}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="interviewDate">Interview Date (Optional)</Label>
              <Input
                id="interviewDate"
                type="date"
                value={interviewDate}
                onChange={(e) => setInterviewDate(e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="followUpDate">Follow-up Date (Optional)</Label>
              <Input
                id="followUpDate"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this application (e.g., recruiter name, salary discussed, next steps...)"
              rows={4}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="reminder"
              checked={reminderSet}
              onChange={(e) => setReminderSet(e.target.checked)}
              className="w-4 h-4"
            />
            <Label htmlFor="reminder" className="flex items-center gap-2 cursor-pointer">
              <Bell className="w-4 h-4" />
              Set reminder for follow-up date
            </Label>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-700">
              <strong>Current Status:</strong>{' '}
              <Badge className={getStatusColor(status)}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            </p>
            {appliedDate && (
              <p className="text-sm text-gray-600 mt-1">
                Applied on: {new Date(appliedDate).toLocaleDateString()}
              </p>
            )}
            {interviewDate && (
              <p className="text-sm text-gray-600 mt-1">
                Interview: {new Date(interviewDate).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          {existingApplication && (
            <Button variant="outline" onClick={handleDelete} className="mr-auto border-red-400 text-red-600 hover:bg-red-50">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          )}
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gray-600 hover:bg-yellow-600">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Save Application
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
