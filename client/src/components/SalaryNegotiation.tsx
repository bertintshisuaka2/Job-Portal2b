import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Copy, Download, Lightbulb } from "lucide-react";
import { NegotiationScript } from "@/lib/salaryNegotiation";
import { toast } from "sonner";

interface SalaryNegotiationProps {
  script: NegotiationScript;
  jobTitle: string;
  company: string;
}

export default function SalaryNegotiation({ script, jobTitle, company }: SalaryNegotiationProps) {
  const handleCopy = () => {
    const content = `
# Salary Negotiation Script: ${jobTitle} at ${company}

## Opening Statement
${script.opening}

## Counter Offer
${script.counterOffer}

## Justification
${script.justification.map(j => `- ${j}`).join('\n')}

## Closing Statement
${script.closingStatement}

## Market Data
- Average Salary: ${script.marketData.averageSalary}
- Salary Range: ${script.marketData.range}
- ${script.marketData.percentile}

## Negotiation Tips
${script.tips.map(t => `- ${t}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!", {
      description: "Negotiation script copied successfully"
    });
  };

  const handleDownload = () => {
    const content = `# Salary Negotiation Script: ${jobTitle} at ${company}\n\n` +
      `## Opening Statement\n${script.opening}\n\n` +
      `## Counter Offer\n${script.counterOffer}\n\n` +
      `## Justification\n${script.justification.map(j => `- ${j}`).join('\n')}\n\n` +
      `## Closing Statement\n${script.closingStatement}\n\n` +
      `## Market Data\n- Average Salary: ${script.marketData.averageSalary}\n- Salary Range: ${script.marketData.range}\n- ${script.marketData.percentile}\n\n` +
      `## Negotiation Tips\n${script.tips.map(t => `- ${t}`).join('\n')}`;

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `salary-negotiation-${company.toLowerCase().replace(/\s+/g, '-')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success("Downloaded!", {
      description: "Negotiation script saved as markdown"
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 mb-4">
        <Button variant="outline" size="sm" onClick={handleCopy}>
          <Copy className="w-4 h-4 mr-2" />
          Copy Script
        </Button>
        <Button variant="outline" size="sm" onClick={handleDownload}>
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>

      {/* Market Data */}
      <Card className="border-2 border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700">
            <TrendingUp className="w-5 h-5" />
            Market Data
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Average Salary</p>
              <p className="text-2xl font-bold text-green-700">{script.marketData.averageSalary}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Salary Range</p>
              <p className="text-2xl font-bold text-green-700">{script.marketData.range}</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-yellow-400 rounded-lg">
            <p className="text-sm text-gray-700">{script.marketData.percentile}</p>
          </div>
        </CardContent>
      </Card>

      {/* Opening Statement */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Opening Statement</CardTitle>
          <CardDescription>Start the conversation with confidence</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-700 leading-relaxed">{script.opening}</p>
        </CardContent>
      </Card>

      {/* Counter Offer */}
      <Card className="border-2 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-gray-600" />
            Suggested Counter Offer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Badge className="text-lg py-2 px-4 bg-gray-600">{script.counterOffer}</Badge>
        </CardContent>
      </Card>

      {/* Justification */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Justification Points</CardTitle>
          <CardDescription>Back up your request with these key points</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {script.justification.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-500 text-gray-600 flex items-center justify-center text-sm font-semibold">
                  {i + 1}
                </span>
                <span className="text-sm text-gray-700 pt-0.5" dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Closing Statement */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Closing Statement</CardTitle>
          <CardDescription>End on a positive, collaborative note</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-700 leading-relaxed">{script.closingStatement}</p>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="border-2 border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-700">
            <Lightbulb className="w-5 h-5" />
            Negotiation Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {script.tips.map((tip, i) => (
              <li key={i} className="text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: tip.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
