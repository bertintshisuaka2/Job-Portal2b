import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Download, Edit2, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface CoverLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
  coverLetter: string;
  jobTitle: string;
  company: string;
}

export default function CoverLetterModal({ 
  isOpen, 
  onClose, 
  coverLetter, 
  jobTitle, 
  company 
}: CoverLetterModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedLetter, setEditedLetter] = useState(coverLetter);

  const handleCopy = () => {
    navigator.clipboard.writeText(editedLetter);
    toast.success("Copied to clipboard!", {
      description: "Cover letter has been copied"
    });
  };

  const handleDownload = () => {
    const blob = new Blob([editedLetter], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cover-letter-${company.toLowerCase().replace(/\s+/g, '-')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success("Downloaded!", {
      description: "Cover letter saved as markdown file"
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Cover Letter for {jobTitle} at {company}
          </DialogTitle>
          <DialogDescription>
            AI-generated cover letter tailored to this position. Review and edit as needed.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit2 className="w-4 h-4 mr-2" />
              {isEditing ? "Preview" : "Edit"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>

          {isEditing ? (
            <Textarea
              value={editedLetter}
              onChange={(e) => setEditedLetter(e.target.value)}
              className="min-h-[500px] font-mono text-sm"
              placeholder="Edit your cover letter here..."
            />
          ) : (
            <div className="prose prose-sm max-w-none bg-yellow-500 p-6 rounded-lg border">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                {editedLetter}
              </pre>
            </div>
          )}

          <div className="flex gap-2 justify-end pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button onClick={handleDownload} className="bg-gray-600 hover:bg-yellow-600">
              <Download className="w-4 h-4 mr-2" />
              Download & Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
