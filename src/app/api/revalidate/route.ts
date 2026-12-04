import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";

const ALLOWED_TAGS = new Set(["projects", "experience"]);

function isAuthorized(request: NextRequest): boolean {
  const secret = process.env.REVALIDATE_SECRET;
  const provided = request.headers.get("x-revalidate-secret");
  if (!secret || !provided) return false;

  const a = Buffer.from(secret);
  const b = Buffer.from(provided);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { tag?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const tag = body.tag;
  if (typeof tag !== "string" || !ALLOWED_TAGS.has(tag)) {
    return Response.json({ error: "Invalid tag" }, { status: 400 });
  }

  // Expira de inmediato: la siguiente visita vuelve a pedir los datos al backend.
  revalidateTag(tag, { expire: 0 });

  return Response.json({ revalidated: true, tag, now: Date.now() });
}
