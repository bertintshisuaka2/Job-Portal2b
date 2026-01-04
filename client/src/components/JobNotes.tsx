import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { StickyNote, Save, X } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface JobNotesProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: number;
  jobTitle: string;
  company: string;
}

export default function JobNotes({
  isOpen,
  onClose,
  jobId,
  jobTitle,
  company
}: JobNotesProps) {
  const [notes, setNotes] = useState("");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Load notes from localStorage
      const savedNotes = localStorage.getItem('jobNotes') || '{}';
      const allNotes = JSON.parse(savedNotes);
      setNotes(allNotes[jobId] || "");
      setHasUnsavedChanges(false);
    }
  }, [isOpen, jobId]);

  const handleSave = () => {
    // Save to localStorage
    const savedNotes = localStorage.getItem('jobNotes') || '{}';
    const allNotes = JSON.parse(savedNotes);
    allNotes[jobId] = notes;
    localStorage.setItem('jobNotes', JSON.stringify(allNotes));
    
    setHasUnsavedChanges(false);
    toast.success("Notes saved successfully!");
  };

  const handleChange = (value: string) => {
    setNotes(value);
    setHasUnsavedChanges(true);
  };

  const handleClose = () => {
    if (hasUnsavedChanges) {
      const confirm = window.confirm("You have unsaved changes. Do you want to save before closing?");
      if (confirm) {
        handleSave();
      }
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <StickyNote className="w-5 h-5 text-black" />
            Job Notes
          </DialogTitle>
          <DialogDescription>
            {jobTitle} at {company}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">
              Your Notes
              {hasUnsavedChanges && (
                <span className="text-orange-500 ml-2">(Unsaved changes)</span>
              )}
            </label>
            <Textarea
              value={notes}
              onChange={(e) => handleChange(e.target.value)}
              className="min-h-[300px] font-mono text-sm"
              placeholder="Add your notes here...&#10;&#10;Examples:&#10;- Interview scheduled for March 15 at 2 PM&#10;- Contact: John Smith (john@company.com)&#10;- Requires 5+ years Python experience&#10;- Salary range: $120k-$150k&#10;- Remote-first company&#10;- Benefits: Health, 401k, unlimited PTO&#10;- Application deadline: March 31"
            />
          </div>

          <div className="bg-blue-50 border border-gray-200 rounded p-3 text-sm">
            <p className="font-semibold text-black mb-1">💡 Tips for effective notes:</p>
            <ul className="text-black space-y-1 ml-4 list-disc">
              <li>Track interview dates and times</li>
              <li>Save contact information (recruiters, hiring managers)</li>
              <li>Note key requirements or skills mentioned</li>
              <li>Record salary expectations and benefits</li>
              <li>Add follow-up reminders and deadlines</li>
              <li>Keep track of questions to ask during interviews</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleClose}
          >
            <X className="w-4 h-4 mr-2" />
            Close
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasUnsavedChanges}
            className="bg-yellow-500 hover:bg-yellow-600 text-black"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Notes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
