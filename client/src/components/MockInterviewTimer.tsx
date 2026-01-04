import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, RotateCcw, Timer, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface MockInterviewTimerProps {
  question: string;
  category: string;
  suggestedTime: number; // in seconds
  onComplete: () => void;
}

export default function MockInterviewTimer({
  question,
  category,
  suggestedTime,
  onComplete
}: MockInterviewTimerProps) {
  const [timeLeft, setTimeLeft] = useState(suggestedTime);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setTimeLeft(suggestedTime);
    setIsRunning(false);
    setIsCompleted(false);
  };

  const getTimeColor = () => {
    const percentage = (timeLeft / suggestedTime) * 100;
    if (percentage > 50) return "text-green-600";
    if (percentage > 25) return "text-gray-700";
    return "text-red-600";
  };

  return (
    <Card className="border-2 border-purple-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Timer className="w-5 h-5" />
              Practice Mode
            </CardTitle>
            <CardDescription className="mt-1">
              Answer within {formatTime(suggestedTime)} for best results
            </CardDescription>
          </div>
          <Badge variant="outline">{category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-yellow-500 rounded-lg">
          <p className="text-sm font-medium text-gray-700">{question}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className={`text-6xl font-bold ${getTimeColor()} transition-colors`}>
            {formatTime(timeLeft)}
          </div>

          {isCompleted && (
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Time's up! Great job practicing!</span>
            </div>
          )}

          <div className="flex gap-2">
            {!isRunning ? (
              <Button onClick={handleStart} className="bg-green-600 hover:bg-green-700">
                <Play className="w-4 h-4 mr-2" />
                Start
              </Button>
            ) : (
              <Button onClick={handlePause} variant="outline">
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </Button>
            )}
            <Button onClick={handleReset} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            {isCompleted && (
              <Button onClick={onComplete} className="bg-gray-600 hover:bg-yellow-600">
                Next Question
              </Button>
            )}
          </div>
        </div>

        <div className="text-xs text-gray-500 text-center space-y-1">
          <p>💡 <strong>Tip:</strong> Use the STAR method (Situation, Task, Action, Result)</p>
          <p>🎯 Aim to finish with 10-15 seconds remaining for a strong conclusion</p>
        </div>
      </CardContent>
    </Card>
  );
}
