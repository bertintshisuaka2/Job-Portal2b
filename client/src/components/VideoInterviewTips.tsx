import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Video, Camera, Mic, Monitor, Lightbulb, CheckCircle2 } from "lucide-react";

export default function VideoInterviewTips() {
  const technicalSetup = [
    {
      icon: <Camera className="w-5 h-5" />,
      title: "Camera Position",
      tips: [
        "Position camera at eye level (use books/laptop stand if needed)",
        "Ensure you're centered in the frame with some headroom",
        "Test your camera angle before the interview",
        "Sit about arm's length away from the camera"
      ]
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: "Lighting",
      tips: [
        "Face a window or light source (avoid backlighting)",
        "Use soft, diffused lighting to avoid harsh shadows",
        "Avoid overhead lighting that creates shadows on your face",
        "Test lighting at the same time of day as your interview"
      ]
    },
    {
      icon: <Mic className="w-5 h-5" />,
      title: "Audio Quality",
      tips: [
        "Use headphones with a built-in microphone for best quality",
        "Test your microphone and adjust volume levels",
        "Choose a quiet room away from traffic/noise",
        "Close windows and silence notifications"
      ]
    },
    {
      icon: <Monitor className="w-5 h-5" />,
      title: "Background",
      tips: [
        "Choose a clean, professional background (plain wall works best)",
        "Remove distracting items from view",
        "Ensure good depth - don't sit too close to the wall",
        "Use virtual backgrounds only if they look professional"
      ]
    }
  ];

  const bestPractices = [
    {
      category: "Before the Interview",
      items: [
        "Test your technology 30 minutes before (camera, mic, internet)",
        "Close unnecessary applications to improve connection",
        "Have a backup plan (phone number, alternative device)",
        "Dress professionally (full outfit, not just top half)",
        "Keep water, notes, and resume nearby but off-camera",
        "Join the call 5 minutes early"
      ]
    },
    {
      category: "During the Interview",
      items: [
        "Look at the camera when speaking, not the screen",
        "Maintain good posture and sit still (avoid swiveling)",
        "Use hand gestures naturally but keep them in frame",
        "Smile and show enthusiasm through facial expressions",
        "Pause briefly before answering to gather thoughts",
        "Mute yourself when not speaking if there's background noise"
      ]
    },
    {
      category: "Body Language",
      items: [
        "Maintain eye contact by looking at the camera",
        "Nod occasionally to show you're listening",
        "Keep your hands visible and use natural gestures",
        "Avoid touching your face or playing with objects",
        "Sit up straight with shoulders back",
        "Show energy and engagement through your expressions"
      ]
    },
    {
      category: "Technical Issues",
      items: [
        "If connection drops, rejoin immediately and apologize briefly",
        "Have interviewer's phone number as backup",
        "If audio fails, suggest switching to phone audio",
        "Stay calm and professional if technical issues occur",
        "Offer to reschedule if problems persist",
        "Test your backup device beforehand"
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Technical Setup */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Video className="w-5 h-5 text-gray-600" />
          Technical Setup
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {technicalSetup.map((section, i) => (
            <Card key={i} className="border-2 border-gray-100">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2 text-gray-700">
                  {section.icon}
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {section.tips.map((tip, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Best Practices */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Best Practices</h3>
        <div className="space-y-4">
          {bestPractices.map((section, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle className="text-base">{section.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-gray-600 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Checklist */}
      <Card className="border-2 border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700">
            <CheckCircle2 className="w-5 h-5" />
            Pre-Interview Checklist
          </CardTitle>
          <CardDescription>Complete these 30 minutes before your interview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "✓ Test camera, microphone, and internet connection",
              "✓ Close unnecessary apps and browser tabs",
              "✓ Charge laptop and have charger plugged in",
              "✓ Silence phone and turn off notifications",
              "✓ Have resume, job description, and notes ready",
              "✓ Prepare 3-5 questions to ask the interviewer",
              "✓ Check your appearance and background",
              "✓ Have water and tissues nearby",
              "✓ Write down interviewer's phone number",
              "✓ Join the call 5 minutes early"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <Badge variant="outline" className="bg-yellow-400 text-green-700 border-green-300">
                  {item}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
