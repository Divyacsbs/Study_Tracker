import { useStudy } from "@/lib/StudyContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Flame, BookOpen, Target, CheckCircle2, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = [
  "hsl(224, 76%, 33%)",
  "hsl(239, 84%, 67%)",
  "hsl(142, 71%, 45%)",
  "hsl(38, 92%, 50%)",
  "hsl(263, 70%, 50%)",
];

export default function Dashboard() {
  const { todayMinutes, weekMinutes, streak, sessions, subjects, tasks } = useStudy();

  const todayHours = (todayMinutes / 60).toFixed(1);
  const weekHours = (weekMinutes / 60).toFixed(1);
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed).length;

  // Weekly chart data
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000);
    const dayStr = d.toDateString();
    const mins = sessions
      .filter(s => new Date(s.date).toDateString() === dayStr)
      .reduce((sum, s) => sum + s.duration, 0);
    return { day: d.toLocaleDateString("en", { weekday: "short" }), minutes: mins, hours: +(mins / 60).toFixed(1) };
  });

  // Subject pie data
  const subjectData = subjects.map(s => ({ name: s.name, value: s.totalMinutes }));

  const stats = [
    { label: "Today's Study", value: `${todayHours}h`, icon: Clock, color: "text-primary" },
    { label: "Day Streak", value: `${streak} 🔥`, icon: Flame, color: "text-warning" },
    { label: "This Week", value: `${weekHours}h`, icon: TrendingUp, color: "text-secondary" },
    { label: "Subjects", value: subjects.length, icon: BookOpen, color: "text-accent" },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-slide-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Track your study progress and stay consistent</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="glass-card hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
                  <p className={`text-2xl font-bold mt-1 animate-count-up ${color}`}>{value}</p>
                </div>
                <div className={`p-2.5 rounded-xl bg-muted ${color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Weekly Study Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weekDays}>
                <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
                  formatter={(val: number) => [`${val}h`, "Study Time"]}
                />
                <Bar dataKey="hours" fill="hsl(224, 76%, 33%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Subject Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={subjectData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={3}>
                  {subjectData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => [`${(val / 60).toFixed(1)}h`, "Time"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-2 justify-center">
              {subjects.slice(0, 5).map((s, i) => (
                <div key={s.id} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-muted-foreground">{s.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Tasks */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">Today's Tasks</CardTitle>
            <span className="text-xs text-muted-foreground">{completedTasks}/{tasks.length} completed</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {tasks.slice(0, 5).map(task => (
              <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                <CheckCircle2 className={`h-5 w-5 shrink-0 ${task.completed ? "text-success" : "text-muted-foreground/40"}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{task.subject}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  task.priority === "high" ? "bg-destructive/10 text-destructive" :
                  task.priority === "medium" ? "bg-warning/10 text-warning" :
                  "bg-muted text-muted-foreground"
                }`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
