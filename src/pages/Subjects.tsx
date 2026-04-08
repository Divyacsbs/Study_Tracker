import { useStudy } from "@/lib/StudyContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = [
  "hsl(224, 76%, 33%)",
  "hsl(239, 84%, 67%)",
  "hsl(142, 71%, 45%)",
  "hsl(38, 92%, 50%)",
  "hsl(263, 70%, 50%)",
];

export default function Subjects() {
  const { subjects } = useStudy();

  const chartData = subjects.map(s => ({
    name: s.name,
    hours: +(s.totalMinutes / 60).toFixed(1),
  }));

  const sorted = [...subjects].sort((a, b) => b.totalMinutes - a.totalMinutes);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Subjects</h1>
        <p className="text-muted-foreground text-sm mt-1">Track time spent per subject</p>
      </div>

      {/* Strongest / Weakest */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="glass-card border-l-4 border-l-success">
          <CardContent className="p-5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Strongest Subject</p>
            <p className="text-lg font-bold text-foreground mt-1">{strongest?.name}</p>
            <p className="text-sm text-success font-medium">{(strongest?.totalMinutes / 60).toFixed(1)}h studied</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-warning">
          <CardContent className="p-5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Needs Attention</p>
            <p className="text-lg font-bold text-foreground mt-1">{weakest?.name}</p>
            <p className="text-sm text-warning font-medium">{(weakest?.totalMinutes / 60).toFixed(1)}h studied</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card className="glass-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Hours per Subject</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} layout="vertical" margin={{ left: 30 }}>
              <XAxis type="number" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={120} />
              <Tooltip formatter={(val: number) => [`${val}h`, "Study Time"]} contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
              <Bar dataKey="hours" radius={[0, 6, 6, 0]}>
                {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Subject List */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((s, i) => (
          <Card key={s.id} className="glass-card hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: COLORS[i % COLORS.length] + "20" }}>
                  <BookOpen className="h-5 w-5" style={{ color: COLORS[i % COLORS.length] }} />
                </div>
                <div>
                  <p className="font-medium text-sm">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{(s.totalMinutes / 60).toFixed(1)} hours</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
