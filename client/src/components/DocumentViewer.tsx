import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Edit2, Save, X, Printer, Share2, Mail, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface DocumentViewerProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: number;
  jobTitle: string;
  company: string;
  resumeMarkdown?: string;
  coverLetterMarkdown?: string;
  recommendationMarkdown?: string;
}

export default function DocumentViewer({
  isOpen,
  onClose,
  jobId,
  jobTitle,
  company,
  resumeMarkdown,
  coverLetterMarkdown,
  recommendationMarkdown
}: DocumentViewerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedResume, setEditedResume] = useState(resumeMarkdown || "");
  const [editedCoverLetter, setEditedCoverLetter] = useState(coverLetterMarkdown || "");
  const [editedRecommendation, setEditedRecommendation] = useState(recommendationMarkdown || "");

  useEffect(() => {
    setEditedResume(resumeMarkdown || "");
    setEditedCoverLetter(coverLetterMarkdown || "");
    setEditedRecommendation(recommendationMarkdown || "");
  }, [resumeMarkdown, coverLetterMarkdown, recommendationMarkdown]);

  const handleShare = async (docType: 'resume' | 'coverLetter' | 'recommendation') => {
    const content = docType === 'resume' ? editedResume : docType === 'coverLetter' ? editedCoverLetter : editedRecommendation;
    const docName = docType === 'resume' ? 'Resume' : docType === 'coverLetter' ? 'Cover Letter' : 'Recommendation Letter';
    const fileName = `${docName.toLowerCase().replace(/\s+/g, '-')}-${company.replace(/\s+/g, '-')}.txt`;
    
    // Try native Web Share API first (works on mobile and some desktop browsers)
    if (navigator.share) {
      try {
        const file = new File([content], fileName, { type: 'text/plain' });
        await navigator.share({
          title: `${docName} - ${jobTitle} at ${company}`,
          text: `Here is my ${docName.toLowerCase()} for the ${jobTitle} position at ${company}.`,
          files: [file]
        });
        toast.success('Document shared successfully!');
        return;
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err);
        }
      }
    }
    
    // Fallback: Show share options
    const shareText = `Here is my ${docName.toLowerCase()} for the ${jobTitle} position at ${company}.\n\n${content}`;
    const encodedText = encodeURIComponent(shareText);
    const encodedSubject = encodeURIComponent(`${docName} - ${jobTitle} at ${company}`);
    
    // Create a temporary modal with share options
    const shareOptions = [
      { name: 'Email', url: `mailto:?subject=${encodedSubject}&body=${encodedText}`, icon: '📧' },
      { name: 'WhatsApp', url: `https://wa.me/?text=${encodedText}`, icon: '💬' },
      { name: 'Copy to Clipboard', action: 'copy', icon: '📋' }
    ];
    
    // Show options as a prompt
    const choice = window.confirm(
      `Share ${docName}:\n\n` +
      `1. Email\n` +
      `2. WhatsApp\n` +
      `3. Copy to Clipboard\n\n` +
      `Click OK to copy to clipboard, or Cancel to open share menu.`
    );
    
    if (choice) {
      // Copy to clipboard
      try {
        await navigator.clipboard.writeText(shareText);
        toast.success('Document copied to clipboard!', {
          description: 'You can now paste it in any app'
        });
      } catch (err) {
        toast.error('Failed to copy to clipboard');
      }
    } else {
      // Show a simple menu
      const shareChoice = window.prompt(
        `Choose sharing method:\n\n` +
        `1 - Email\n` +
        `2 - WhatsApp\n` +
        `3 - Copy to Clipboard\n\n` +
        `Enter number (1-3):`
      );
      
      if (shareChoice === '1') {
        window.open(`mailto:?subject=${encodedSubject}&body=${encodedText}`, '_blank');
      } else if (shareChoice === '2') {
        window.open(`https://wa.me/?text=${encodedText}`, '_blank');
      } else if (shareChoice === '3') {
        try {
          await navigator.clipboard.writeText(shareText);
          toast.success('Document copied to clipboard!');
        } catch (err) {
          toast.error('Failed to copy to clipboard');
        }
      }
    }
  };

  const handlePrint = (docType: 'resume' | 'coverLetter' | 'recommendation') => {
    const content = docType === 'resume' ? editedResume : docType === 'coverLetter' ? editedCoverLetter : editedRecommendation;
    const docName = docType === 'resume' ? 'Resume' : docType === 'coverLetter' ? 'Cover Letter' : 'Recommendation Letter';
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Please allow popups to print documents');
      return;
    }
    
    // Format markdown as HTML with proper styling
    const htmlContent = content
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>');
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${docName} - ${jobTitle} at ${company}</title>
          <style>
            @media print {
              @page { margin: 1in; }
              body { margin: 0; }
            }
            body {
              font-family: 'Times New Roman', serif;
              font-size: 12pt;
              line-height: 1.6;
              color: #000;
              max-width: 8.5in;
              margin: 0 auto;
              padding: 20px;
            }
            h1 { font-size: 18pt; margin-bottom: 10px; }
            h2 { font-size: 14pt; margin-top: 20px; margin-bottom: 10px; }
            h3 { font-size: 12pt; margin-top: 15px; margin-bottom: 8px; }
            p { margin-bottom: 10px; }
            strong { font-weight: bold; }
            em { font-style: italic; }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
    
    toast.success(`${docName} ready to print`);
  };

  const handleSave = () => {
    // Save to localStorage
    const savedDocs = localStorage.getItem('editedDocuments') || '{}';
    const docs = JSON.parse(savedDocs);
    docs[jobId] = {
      resume: editedResume,
      coverLetter: editedCoverLetter,
      recommendation: editedRecommendation
    };
    localStorage.setItem('editedDocuments', JSON.stringify(docs));
    
    setIsEditing(false);
    toast.success("Documents saved successfully!");
  };

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    toast.success(`${filename} downloaded`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            Documents for {jobTitle}
          </DialogTitle>
          <DialogDescription>
            {company} - Job #{jobId}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="resume" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="resume">Resume</TabsTrigger>
            <TabsTrigger value="coverLetter">Cover Letter</TabsTrigger>
            <TabsTrigger value="recommendation">Recommendation</TabsTrigger>
          </TabsList>

          <TabsContent value="resume" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Tailored Resume</h3>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleShare('resume')}
                  className="border-green-400 text-green-600 hover:bg-green-50"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePrint('resume')}
                  className="border-gray-400 text-gray-600 hover:bg-blue-50"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDownload(editedResume, `resume-job${jobId}-${company.replace(/\s+/g, '-')}.md`)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                {!isEditing && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </div>
            {isEditing ? (
              <Textarea
                value={editedResume}
                onChange={(e) => setEditedResume(e.target.value)}
                className="min-h-[400px] font-mono text-sm"
                placeholder="Resume content..."
              />
            ) : (
              <div className="bg-yellow-500 p-4 rounded border min-h-[400px] whitespace-pre-wrap font-mono text-sm">
                {editedResume || "No resume available"}
              </div>
            )}
          </TabsContent>

          <TabsContent value="coverLetter" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Cover Letter</h3>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleShare('coverLetter')}
                  className="border-green-400 text-green-600 hover:bg-green-50"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePrint('coverLetter')}
                  className="border-gray-400 text-gray-600 hover:bg-blue-50"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDownload(editedCoverLetter, `cover-letter-job${jobId}-${company.replace(/\s+/g, '-')}.md`)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                {!isEditing && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </div>
            {isEditing ? (
              <Textarea
                value={editedCoverLetter}
                onChange={(e) => setEditedCoverLetter(e.target.value)}
                className="min-h-[400px] font-mono text-sm"
                placeholder="Cover letter content..."
              />
            ) : (
              <div className="bg-yellow-500 p-4 rounded border min-h-[400px] whitespace-pre-wrap font-mono text-sm">
                {editedCoverLetter || "No cover letter available"}
              </div>
            )}
          </TabsContent>

          <TabsContent value="recommendation" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Recommendation Letter</h3>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleShare('recommendation')}
                  className="border-green-400 text-green-600 hover:bg-green-50"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePrint('recommendation')}
                  className="border-gray-400 text-gray-600 hover:bg-blue-50"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDownload(editedRecommendation, `recommendation-job${jobId}-${company.replace(/\s+/g, '-')}.md`)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                {!isEditing && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </div>
            {isEditing ? (
              <Textarea
                value={editedRecommendation}
                onChange={(e) => setEditedRecommendation(e.target.value)}
                className="min-h-[400px] font-mono text-sm"
                placeholder="Recommendation letter content..."
              />
            ) : (
              <div className="bg-yellow-500 p-4 rounded border min-h-[400px] whitespace-pre-wrap font-mono text-sm">
                {editedRecommendation || "No recommendation letter available"}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} className="bg-yellow-400 text-black hover:bg-yellow-500">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
