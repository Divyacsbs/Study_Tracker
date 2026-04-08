import { useStudy } from "@/lib/StudyContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Flame, Star, Award, Medal, Sparkles } from "lucide-react";

export default function Achievements() {
  const { streak, weekMinutes, sessions } = useStudy();

  const totalHours = +(sessions.reduce((sum, s) => sum + s.duration, 0) / 60).toFixed(1);

  const achievements = [
    { icon: Flame, label: "First Streak", desc: "Study 3 days in a row", unlocked: streak >= 3, progress: Math.min(streak, 3), target: 3 },
    { icon: Star, label: "Week Warrior", desc: "Study 7 days in a row", unlocked: streak >= 7, progress: Math.min(streak, 7), target: 7 },
    { icon: Trophy, label: "10 Hours Club", desc: "Study 10 total hours", unlocked: totalHours >= 10, progress: Math.min(totalHours, 10), target: 10 },
    { icon: Award, label: "50 Hours Master", desc: "Study 50 total hours", unlocked: totalHours >= 50, progress: Math.min(totalHours, 50), target: 50 },
    { icon: Medal, label: "Century Scholar", desc: "Study 100 total hours", unlocked: totalHours >= 100, progress: Math.min(totalHours, 100), target: 100 },
    { icon: Sparkles, label: "Marathon", desc: "30-day streak", unlocked: streak >= 30, progress: Math.min(streak, 30), target: 30 },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Achievements</h1>
        <p className="text-muted-foreground text-sm mt-1">Earn badges by staying consistent</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="glass-card text-center">
          <CardContent className="py-5">
            <p className="text-3xl font-bold text-primary">{streak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
        <Card className="glass-card text-center">
          <CardContent className="py-5">
            <p className="text-3xl font-bold text-secondary">{totalHours}h</p>
            <p className="text-xs text-muted-foreground">Total Study</p>
          </CardContent>
        </Card>
        <Card className="glass-card text-center">
          <CardContent className="py-5">
            <p className="text-3xl font-bold text-accent">{achievements.filter(a => a.unlocked).length}</p>
            <p className="text-xs text-muted-foreground">Badges Earned</p>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <div className="grid sm:grid-cols-2 gap-4">
        {achievements.map(a => {
          const pct = Math.round((a.progress / a.target) * 100);
          return (
            <Card key={a.label} className={`glass-card transition-all ${a.unlocked ? "border-warning/30 shadow-sm" : "opacity-70"}`}>
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${a.unlocked ? "bg-warning/10" : "bg-muted"}`}>
                  <a.icon className={`h-6 w-6 ${a.unlocked ? "text-warning" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{a.label}</p>
                  <p className="text-xs text-muted-foreground">{a.desc}</p>
                  <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${a.unlocked ? "bg-warning" : "bg-primary/50"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{a.progress}/{a.target}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
