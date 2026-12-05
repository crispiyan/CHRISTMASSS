import { NextRequest, NextResponse } from "next/server";
import { detectSite } from "@/lib/supported-sites";
import { getResolver } from "@/lib/resolvers";
import { isValidHttpUrl } from "@/lib/resolvers/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function handle(rawUrl: string | null) {
  const startedAt = Date.now();

  if (!rawUrl || !rawUrl.trim()) {
    return NextResponse.json(
      { ok: false, error: "Missing url." },
      { status: 400 }
    );
  }

  const trimmed = rawUrl.trim();
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  if (!isValidHttpUrl(withProto)) {
    return NextResponse.json(
      { ok: false, error: "That doesn't look like a valid link." },
      { status: 400 }
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(withProto);
  } catch {
    return NextResponse.json(
      { ok: false, error: "That doesn't look like a valid link." },
      { status: 400 }
    );
  }

  const detection = detectSite(withProto);
  if (!detection.detected || !detection.site) {
    return NextResponse.json(
      { ok: false, error: "Service not recognised." },
      { status: 422 }
    );
  }

  const resolver = getResolver(detection.site.id);

  try {
    const result = await resolver(parsed, withProto);
    const elapsedMs = Date.now() - startedAt;

    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error, elapsedMs },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      site: {
        id: detection.site.id,
        name: detection.site.name,
        tagline: detection.site.tagline,
        successRate: detection.site.successRate,
      },
      destination: result.destination,
      elapsedMs,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error resolving this link." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  return handle(url);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    return handle(typeof body?.url === "string" ? body.url : null);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }
}
