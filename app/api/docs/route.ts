import { Doc } from "@/lib/domain/Doc";
import { NextResponse } from "next/server";

const docs: Doc[] = [
  { id: "1", title: "Title", lenguage: "en", body: "Welcome" },
  { id: "2", title: "Titulo", lenguage: "es", body: "Bienvenido" },
];

export async function GET() {
  return NextResponse.json(docs, {
    headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=300" },
  });
}
