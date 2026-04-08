import { useState, useCallback } from "react";

export interface StudySession {
  id: string;
  subject: string;
  duration: number; // minutes
  date: string; // ISO date
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  totalMinutes: number;
}

export interface Goal {
  id: string;
  title: string;
  targetMinutes: number;
  currentMinutes: number;
  type: "daily" | "weekly";
  date: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  subject: string;
  createdAt: string;
  updatedAt: string;
}

// Sample data
const sampleSubjects: Subject[] = [
  { id: "1", name: "Mathematics", color: "hsl(224, 76%, 33%)", totalMinutes: 480 },
  { id: "2", name: "Physics", color: "hsl(239, 84%, 67%)", totalMinutes: 360 },
  { id: "3", name: "Chemistry", color: "hsl(142, 71%, 45%)", totalMinutes: 240 },
  { id: "4", name: "English", color: "hsl(38, 92%, 50%)", totalMinutes: 180 },
  { id: "5", name: "Computer Science", color: "hsl(263, 70%, 50%)", totalMinutes: 420 },
];

const sampleSessions: StudySession[] = [
  { id: "1", subject: "Mathematics", duration: 45, date: new Date().toISOString(), completed: true },
  { id: "2", subject: "Physics", duration: 30, date: new Date().toISOString(), completed: true },
  { id: "3", subject: "Chemistry", duration: 25, date: new Date(Date.now() - 86400000).toISOString(), completed: true },
  { id: "4", subject: "English", duration: 40, date: new Date(Date.now() - 86400000).toISOString(), completed: true },
  { id: "5", subject: "Mathematics", duration: 50, date: new Date(Date.now() - 172800000).toISOString(), completed: true },
  { id: "6", subject: "Computer Science", duration: 60, date: new Date(Date.now() - 172800000).toISOString(), completed: true },
];

const sampleTasks: Task[] = [
  { id: "1", title: "Solve Chapter 5 problems", subject: "Mathematics", dueDate: new Date().toISOString(), completed: false, priority: "high" },
  { id: "2", title: "Read optics notes", subject: "Physics", dueDate: new Date().toISOString(), completed: true, priority: "medium" },
  { id: "3", title: "Complete lab report", subject: "Chemistry", dueDate: new Date(Date.now() + 86400000).toISOString(), completed: false, priority: "high" },
  { id: "4", title: "Essay draft", subject: "English", dueDate: new Date(Date.now() + 172800000).toISOString(), completed: false, priority: "low" },
];

const sampleGoals: Goal[] = [
  { id: "1", title: "Study 4 hours today", targetMinutes: 240, currentMinutes: 75, type: "daily", date: new Date().toISOString() },
  { id: "2", title: "Complete 20 hours this week", targetMinutes: 1200, currentMinutes: 680, type: "weekly", date: new Date().toISOString() },
];

const sampleNotes: Note[] = [
  { id: "1", title: "Integration formulas", content: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C\n∫eˣ dx = eˣ + C\n∫sin(x) dx = -cos(x) + C", subject: "Mathematics", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "2", title: "Newton's Laws", content: "1. Object at rest stays at rest\n2. F = ma\n3. Every action has equal opposite reaction", subject: "Physics", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export function useStudyStore() {
  const [sessions, setSessions] = useState<StudySession[]>(sampleSessions);
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [subjects, setSubjects] = useState<Subject[]>(sampleSubjects);
  const [goals, setGoals] = useState<Goal[]>(sampleGoals);
  const [notes, setNotes] = useState<Note[]>(sampleNotes);
  const [streak, setStreak] = useState(7);

  const addSession = useCallback((session: Omit<StudySession, "id">) => {
    setSessions(prev => [...prev, { ...session, id: crypto.randomUUID() }]);
  }, []);

  const addTask = useCallback((task: Omit<Task, "id">) => {
    setTasks(prev => [...prev, { ...task, id: crypto.randomUUID() }]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const addSubject = useCallback((subject: Omit<Subject, "id">) => {
    setSubjects(prev => [...prev, { ...subject, id: crypto.randomUUID() }]);
  }, []);

  const addGoal = useCallback((goal: Omit<Goal, "id">) => {
    setGoals(prev => [...prev, { ...goal, id: crypto.randomUUID() }]);
  }, []);

  const updateGoalProgress = useCallback((id: string, minutes: number) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, currentMinutes: g.currentMinutes + minutes } : g));
  }, []);

  const addNote = useCallback((note: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString();
    setNotes(prev => [...prev, { ...note, id: crypto.randomUUID(), createdAt: now, updatedAt: now }]);
  }, []);

  const updateNote = useCallback((id: string, updates: Partial<Pick<Note, "title" | "content" | "subject">>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  }, []);

  const todayMinutes = sessions
    .filter(s => new Date(s.date).toDateString() === new Date().toDateString())
    .reduce((sum, s) => sum + s.duration, 0);

  const weekMinutes = sessions
    .filter(s => {
      const d = new Date(s.date);
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 86400000);
      return d >= weekAgo;
    })
    .reduce((sum, s) => sum + s.duration, 0);

  return {
    sessions, tasks, subjects, goals, notes, streak,
    todayMinutes, weekMinutes,
    addSession, addTask, toggleTask, deleteTask,
    addSubject, addGoal, updateGoalProgress,
    addNote, updateNote, deleteNote,
  };
}
