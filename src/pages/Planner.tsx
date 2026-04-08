import { useState } from "react";
import { useStudy } from "@/lib/StudyContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Circle, Plus, Trash2, CalendarDays } from "lucide-react";

export default function Planner() {
  const { tasks, subjects, addTask, toggleTask, deleteTask } = useStudy();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");

  const handleAdd = () => {
    if (!title || !subject) return;
    addTask({ title, subject, dueDate: new Date().toISOString(), completed: false, priority });
    setTitle("");
    setSubject("");
    setPriority("medium");
  };

  const pending = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Daily Planner</h1>
        <p className="text-muted-foreground text-sm mt-1">Organize your study tasks for the day</p>
      </div>

      {/* Add Task */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Input placeholder="Task title..." value={title} onChange={e => setTitle(e.target.value)} className="flex-1" />
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="Subject" /></SelectTrigger>
              <SelectContent>
                {subjects.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={priority} onValueChange={v => setPriority(v as "low" | "medium" | "high")}>
              <SelectTrigger className="w-full sm:w-32"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleAdd} className="shrink-0"><Plus className="h-4 w-4 mr-1" /> Add</Button>
          </div>
        </CardContent>
      </Card>

      {/* Pending */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-warning" /> Pending ({pending.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {pending.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">All done! 🎉</p>}
          {pending.map(task => (
            <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors group">
              <button onClick={() => toggleTask(task.id)}><Circle className="h-5 w-5 text-muted-foreground/40 hover:text-success transition-colors" /></button>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{task.title}</p>
                <p className="text-xs text-muted-foreground">{task.subject}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                task.priority === "high" ? "bg-destructive/10 text-destructive" :
                task.priority === "medium" ? "bg-warning/10 text-warning" :
                "bg-muted text-muted-foreground"
              }`}>{task.priority}</span>
              <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Completed */}
      {completed.length > 0 && (
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-success" /> Completed ({completed.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {completed.map(task => (
              <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-success/5">
                <button onClick={() => toggleTask(task.id)}><CheckCircle2 className="h-5 w-5 text-success" /></button>
                <div className="flex-1">
                  <p className="text-sm font-medium line-through text-muted-foreground">{task.title}</p>
                  <p className="text-xs text-muted-foreground">{task.subject}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
