import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, MessageSquare, Building2, Download, Copy, Timer, Video, DollarSign } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import MockInterviewTimer from "@/components/MockInterviewTimer";
import VideoInterviewTips from "@/components/VideoInterviewTips";
import SalaryNegotiation from "@/components/SalaryNegotiation";
import { generateSalaryNegotiation } from "@/lib/salaryNegotiation";

interface InterviewQuestion {
  question: string;
  category: string;
  suggestedAnswer: string;
  tips: string[];
}

interface InterviewPrepProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  company: string;
  technicalQuestions: InterviewQuestion[];
  behavioralQuestions: InterviewQuestion[];
  companySpecific: InterviewQuestion[];
  tips: string[];
  job: any;
  userProfile: any;
}

export default function InterviewPrep({
  isOpen,
  onClose,
  jobTitle,
  company,
  technicalQuestions,
  behavioralQuestions,
  companySpecific,
  tips,
  job,
  userProfile
}: InterviewPrepProps) {
  const [currentPracticeIndex, setCurrentPracticeIndex] = useState(0);
  const allQuestions = [...technicalQuestions, ...behavioralQuestions, ...companySpecific];
  const salaryScript = generateSalaryNegotiation(job, userProfile);

  const handleCopy = () => {
    const content = `
# Interview Preparation: ${jobTitle} at ${company}

## Technical Questions
${technicalQuestions.map((q, i) => `
### ${i + 1}. ${q.question}
**Category:** ${q.category}

**Suggested Answer:**
${q.suggestedAnswer}

**Tips:**
${q.tips.map(tip => `- ${tip}`).join('\n')}
`).join('\n')}

## Behavioral Questions
${behavioralQuestions.map((q, i) => `
### ${i + 1}. ${q.question}
**Category:** ${q.category}

**Suggested Answer:**
${q.suggestedAnswer}

**Tips:**
${q.tips.map(tip => `- ${tip}`).join('\n')}
`).join('\n')}

## Company-Specific Questions
${companySpecific.map((q, i) => `
### ${i + 1}. ${q.question}
**Category:** ${q.category}

**Suggested Answer:**
${q.suggestedAnswer}

**Tips:**
${q.tips.map(tip => `- ${tip}`).join('\n')}
`).join('\n')}

## General Interview Tips
${tips.map(tip => `- ${tip}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!", {
      description: "Interview prep guide copied successfully"
    });
  };

  const handleDownload = () => {
    const content = `# Interview Preparation: ${jobTitle} at ${company}\n\n` +
      `## Technical Questions\n${technicalQuestions.map((q, i) => `\n### ${i + 1}. ${q.question}\n**Category:** ${q.category}\n\n**Suggested Answer:**\n${q.suggestedAnswer}\n\n**Tips:**\n${q.tips.map(tip => `- ${tip}`).join('\n')}`).join('\n')}\n\n` +
      `## Behavioral Questions\n${behavioralQuestions.map((q, i) => `\n### ${i + 1}. ${q.question}\n**Category:** ${q.category}\n\n**Suggested Answer:**\n${q.suggestedAnswer}\n\n**Tips:**\n${q.tips.map(tip => `- ${tip}`).join('\n')}`).join('\n')}\n\n` +
      `## Company-Specific Questions\n${companySpecific.map((q, i) => `\n### ${i + 1}. ${q.question}\n**Category:** ${q.category}\n\n**Suggested Answer:**\n${q.suggestedAnswer}\n\n**Tips:**\n${q.tips.map(tip => `- ${tip}`).join('\n')}`).join('\n')}\n\n` +
      `## General Interview Tips\n${tips.map(tip => `- ${tip}`).join('\n')}`;

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-prep-${company.toLowerCase().replace(/\s+/g, '-')}-${jobTitle.toLowerCase().replace(/\s+/g, '-')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success("Downloaded!", {
      description: "Interview prep guide saved as markdown"
    });
  };

  const handleNextQuestion = () => {
    if (currentPracticeIndex < allQuestions.length - 1) {
      setCurrentPracticeIndex(currentPracticeIndex + 1);
      toast.success("Next question loaded!");
    } else {
      toast.success("Practice complete!", {
        description: "You've practiced all questions. Great job!"
      });
      setCurrentPracticeIndex(0);
    }
  };

  const QuestionCard = ({ question }: { question: InterviewQuestion }) => (
    <Card className="mb-4">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{question.question}</CardTitle>
            <Badge variant="outline" className="mt-2">{question.category}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm text-gray-600 mb-2">Suggested Answer:</h4>
          <p className="text-sm text-gray-700 leading-relaxed">{question.suggestedAnswer}</p>
        </div>
        <div>
          <h4 className="font-semibold text-sm text-gray-600 mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Tips:
          </h4>
          <ul className="list-disc list-inside space-y-1">
            {question.tips.map((tip, i) => (
              <li key={i} className="text-sm text-gray-700">{tip}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Interview Preparation</DialogTitle>
          <DialogDescription>
            {jobTitle} at {company}
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 mb-4">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            <Copy className="w-4 h-4 mr-2" />
            Copy All
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>

        <Tabs defaultValue="technical" className="w-full">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="technical">
              <MessageSquare className="w-4 h-4 mr-1" />
              Technical
            </TabsTrigger>
            <TabsTrigger value="behavioral">
              <MessageSquare className="w-4 h-4 mr-1" />
              Behavioral
            </TabsTrigger>
            <TabsTrigger value="company">
              <Building2 className="w-4 h-4 mr-1" />
              Company
            </TabsTrigger>
            <TabsTrigger value="practice">
              <Timer className="w-4 h-4 mr-1" />
              Practice
            </TabsTrigger>
            <TabsTrigger value="video">
              <Video className="w-4 h-4 mr-1" />
              Video Tips
            </TabsTrigger>
            <TabsTrigger value="salary">
              <DollarSign className="w-4 h-4 mr-1" />
              Salary
            </TabsTrigger>
            <TabsTrigger value="tips">
              <Lightbulb className="w-4 h-4 mr-1" />
              Tips
            </TabsTrigger>
          </TabsList>

          <TabsContent value="technical" className="mt-4">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                Technical questions to assess your skills and problem-solving abilities.
              </p>
              {technicalQuestions.map((q, i) => (
                <QuestionCard key={i} question={q} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="behavioral" className="mt-4">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                Behavioral questions to understand your work style and past experiences.
              </p>
              {behavioralQuestions.map((q, i) => (
                <QuestionCard key={i} question={q} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="company" className="mt-4">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                Company-specific questions tailored to {company}'s culture and values.
              </p>
              {companySpecific.map((q, i) => (
                <QuestionCard key={i} question={q} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="practice" className="mt-4">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                Practice answering questions with a timer. Question {currentPracticeIndex + 1} of {allQuestions.length}
              </p>
              {allQuestions[currentPracticeIndex] && (
                <MockInterviewTimer
                  question={allQuestions[currentPracticeIndex].question}
                  category={allQuestions[currentPracticeIndex].category}
                  suggestedTime={180}
                  onComplete={handleNextQuestion}
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="video" className="mt-4">
            <VideoInterviewTips />
          </TabsContent>

          <TabsContent value="salary" className="mt-4">
            <SalaryNegotiation script={salaryScript} jobTitle={jobTitle} company={company} />
          </TabsContent>

          <TabsContent value="tips" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-black" />
                  General Interview Tips
                </CardTitle>
                <CardDescription>
                  Key strategies for interview success at {company}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-500 text-gray-600 flex items-center justify-center text-sm font-semibold">
                        {i + 1}
                      </span>
                      <span className="text-sm text-gray-700 pt-0.5">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
