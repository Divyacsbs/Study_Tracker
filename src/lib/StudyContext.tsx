import React, { createContext, useContext } from "react";
import { useStudyStore } from "./store";

type StudyStoreReturn = ReturnType<typeof useStudyStore>;

const StudyContext = createContext<StudyStoreReturn | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const store = useStudyStore();
  return <StudyContext.Provider value={store}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error("useStudy must be used within StudyProvider");
  return ctx;
}
