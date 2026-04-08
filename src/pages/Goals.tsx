import { useStudy } from "@/lib/StudyContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target, Trophy, Zap } from "lucide-react";

export default function Goals() {
  const { goals } = useStudy();

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Goals</h1>
        <p className="text-muted-foreground text-sm mt-1">Set targets and track your progress</p>
      </div>

      {/* Goals */}
      <div className="space-y-4">
        {goals.map(goal => {
          const pct = Math.min(100, Math.round((goal.currentMinutes / goal.targetMinutes) * 100));
          const isComplete = pct >= 100;
          return (
            <Card key={goal.id} className={`glass-card ${isComplete ? "border-success/30" : ""}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${isComplete ? "bg-success/10" : "bg-primary/10"}`}>
                      {isComplete ? <Trophy className="h-5 w-5 text-success" /> : <Target className="h-5 w-5 text-primary" />}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{goal.title}</p>
                      <p className="text-xs text-muted-foreground capitalize">{goal.type} goal</p>
                    </div>
                  </div>
                  <span className={`text-lg font-bold ${isComplete ? "text-success" : "text-primary"}`}>{pct}%</span>
                </div>
                <Progress value={pct} className="h-3 rounded-full" />
                <div className="flex justify-between mt-3 text-xs text-muted-foreground">
                  <span>{(goal.currentMinutes / 60).toFixed(1)}h done</span>
                  <span>{(goal.targetMinutes / 60).toFixed(1)}h target</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Badges */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Zap className="h-4 w-4 text-warning" /> Achievement Badges
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { emoji: "🔥", label: "7-Day Streak", unlocked: true },
              { emoji: "📚", label: "50 Hours", unlocked: true },
              { emoji: "🎯", label: "Goal Crusher", unlocked: false },
              { emoji: "🏆", label: "Top Learner", unlocked: false },
            ].map(badge => (
              <div key={badge.label} className={`text-center p-4 rounded-xl border transition-colors ${
                badge.unlocked ? "bg-warning/5 border-warning/20" : "bg-muted/50 border-border opacity-50"
              }`}>
                <span className="text-3xl">{badge.emoji}</span>
                <p className="text-xs font-medium mt-2 text-foreground">{badge.label}</p>
                <p className="text-[10px] text-muted-foreground">{badge.unlocked ? "Unlocked" : "Locked"}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
