import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Coffee, Brain } from "lucide-react";

type TimerMode = "study" | "break";

export default function StudyTimer() {
  const [mode, setMode] = useState<TimerMode>("study");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessions] = useState(0);

  const studyTime = 25 * 60;
  const breakTime = 5 * 60;
  const totalTime = mode === "study" ? studyTime : breakTime;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsRunning(false);
          if (mode === "study") {
            setSessions(s => s + 1);
            setMode("break");
            return breakTime;
          } else {
            setMode("study");
            return studyTime;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, mode]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(mode === "study" ? studyTime : breakTime);
  }, [mode]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Study Timer</h1>
        <p className="text-muted-foreground text-sm mt-1">Pomodoro technique — 25 min study, 5 min break</p>
      </div>

      <Card className="glass-card">
        <CardContent className="flex flex-col items-center py-10">
          {/* Mode indicator */}
          <div className="flex items-center gap-2 mb-8">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              mode === "study" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              <Brain className="h-4 w-4" /> Study
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              mode === "break" ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"
            }`}>
              <Coffee className="h-4 w-4" /> Break
            </div>
          </div>

          {/* Circular Timer */}
          <div className="relative w-64 h-64 mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 256 256">
              <circle cx="128" cy="128" r="120" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
              <circle
                cx="128" cy="128" r="120" fill="none"
                stroke={mode === "study" ? "hsl(var(--primary))" : "hsl(var(--success))"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-display font-bold text-foreground tabular-nums">
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </span>
              <span className="text-sm text-muted-foreground mt-2 capitalize">{mode} mode</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={reset}>
              <RotateCcw className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              className="rounded-full h-14 px-10 text-base font-semibold"
              onClick={() => setIsRunning(!isRunning)}
            >
              {isRunning ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
              {isRunning ? "Pause" : "Start"}
            </Button>
          </div>

          {/* Sessions count */}
          <div className="mt-8 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sessions completed:</span>
            <span className="text-lg font-bold text-primary">{sessionsCompleted}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
