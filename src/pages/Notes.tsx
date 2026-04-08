import { useState } from "react";
import { useStudy } from "@/lib/StudyContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Edit2, Save, X, StickyNote } from "lucide-react";

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote, subjects } = useStudy();
  const [isAdding, setIsAdding] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", content: "", subject: "" });

  const handleAdd = () => {
    if (!form.title || !form.content) return;
    addNote({ title: form.title, content: form.content, subject: form.subject || "General" });
    setForm({ title: "", content: "", subject: "" });
    setIsAdding(false);
  };

  const handleUpdate = () => {
    if (!editId) return;
    updateNote(editId, { title: form.title, content: form.content, subject: form.subject });
    setEditId(null);
    setForm({ title: "", content: "", subject: "" });
  };

  const startEdit = (note: typeof notes[0]) => {
    setEditId(note.id);
    setForm({ title: note.title, content: note.content, subject: note.subject });
    setIsAdding(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Notes</h1>
          <p className="text-muted-foreground text-sm mt-1">Quick study notes and key points</p>
        </div>
        <Button onClick={() => { setIsAdding(true); setEditId(null); setForm({ title: "", content: "", subject: "" }); }}>
          <Plus className="h-4 w-4 mr-1" /> Add Note
        </Button>
      </div>

      {/* Add / Edit Form */}
      {(isAdding || editId) && (
        <Card className="glass-card">
          <CardContent className="pt-6 space-y-3">
            <Input placeholder="Note title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            <Textarea placeholder="Write your notes here..." rows={4} value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
            <Input placeholder="Subject (optional)" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
            <div className="flex gap-2">
              <Button onClick={editId ? handleUpdate : handleAdd}>
                <Save className="h-4 w-4 mr-1" /> {editId ? "Update" : "Save"}
              </Button>
              <Button variant="outline" onClick={() => { setIsAdding(false); setEditId(null); }}>
                <X className="h-4 w-4 mr-1" /> Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes List */}
      {notes.length === 0 && !isAdding && (
        <div className="text-center py-16">
          <StickyNote className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No notes yet. Start taking study notes!</p>
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-4">
        {notes.map(note => (
          <Card key={note.id} className="glass-card hover:shadow-md transition-shadow group">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-sm text-foreground">{note.title}</h3>
                  <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{note.subject}</span>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => startEdit(note)} className="p-1.5 rounded-md hover:bg-muted">
                    <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                  <button onClick={() => deleteNote(note.id)} className="p-1.5 rounded-md hover:bg-destructive/10">
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground whitespace-pre-line line-clamp-4 mt-2">{note.content}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-3">
                {new Date(note.updatedAt).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
