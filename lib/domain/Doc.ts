// idioms

//types

export type Lenguage = "en" | "es";

export interface Doc {
  id: string;
  title: string;
  lenguage: Lenguage;
  body: string;
}

export type LenguageFilter = Lenguage | "all";

export const matchesSearch = (doc: Doc, query: string): boolean => {
  // if we dont have a query
  if (!query.trim()) return true;

  const q = query.toLowerCase();

  return (
    doc.title.toLowerCase().includes(q) || doc.body.toLowerCase().includes(q)
  );
};

// matches
export const matchesLenguage = (doc: Doc, filter: LenguageFilter): boolean => {
  if (filter === "all") return true;
  return doc.lenguage === filter;
};

// sumarise
export const summarize = (body: string, maxChars = 200): string => {
  if (body.length <= maxChars) return body;

  return body.slice(0, maxChars).trimEnd + "...";
};
