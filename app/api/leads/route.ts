import { NextRequest, NextResponse } from "next/server";
import { randomUUID, createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

export const runtime = "nodejs";

const leadSchema = z.object({
  brandLink: z.string().trim().min(3).max(500),

  email: z.string().trim().email().max(254),

  niche: z.enum([
    "Restaurant",
    "E-Commerce",
    "Real Estate",
    "SaaS / Service",
  ]),

  package: z.enum([
    "Free Sample Hook",
    "Starter Ad Pack",
    "Growth Performance Pack",
    "Full Brand Launch Bundle",
    "Custom Package",
  ]),

  companyFax: z.string().max(200).optional(),
});

const attempts = new Map<
  string,
  { count: number; expires: number }
>();

function limited(key: string) {
  const now = Date.now();

  if (attempts.size > 1000) {
    for (const [id, item] of attempts.entries()) {
      if (item.expires <= now) {
        attempts.delete(id);
      }
    }
  }

  const current = attempts.get(key);

  if (!current || current.expires <= now) {
    attempts.set(key, {
      count: 1,
      expires: now + 15 * 60 * 1000,
    });

    return false;
  }

  if (current.count >= 5) return true;

  current.count += 1;

  return false;
}

function normalizeLink(input: string) {
  if (input.startsWith("@")) {
    const handle = input.slice(1);

    if (!/^[a-zA-Z0-9._]{1,30}$/.test(handle)) {
      return null;
    }

    return `https://www.instagram.com/${handle}/`;
  }

  try {
    const value = /^https?:\/\//i.test(input)
      ? input
      : `https://${input}`;

    const url = new URL(value);

    if (
      !["http:", "https:"].includes(url.protocol) ||
      !url.hostname.includes(".") ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  const contentType =
    request.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { message: "JSON submissions are required." },
      { status: 415 }
    );
  }

  const length = Number(
    request.headers.get("content-length") || "0"
  );

  if (length > 8192) {
    return NextResponse.json(
      { message: "Submission is too large." },
      { status: 413 }
    );
  }

  let body: unknown;

  try {
    const raw = await request.text();

    if (Buffer.byteLength(raw) > 8192) {
      return NextResponse.json(
        { message: "Submission is too large." },
        { status: 413 }
      );
    }

    body = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { message: "Invalid submission." },
      { status: 400 }
    );
  }

  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message:
          "Please provide a valid email, brand link and industry.",
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.companyFax) {
    return NextResponse.json({ success: true });
  }

  const brandLink = normalizeLink(data.brandLink);

  if (!brandLink) {
    return NextResponse.json(
      {
        message:
          "Please enter a valid website or Instagram username.",
      },
      { status: 400 }
    );
  }

  const key = createHash("sha256")
    .update(data.email.toLowerCase())
    .digest("hex");

  if (limited(key)) {
    return NextResponse.json(
      {
        message:
          "Too many requests. Please try again in 15 minutes.",
      },
      { status: 429 }
    );
  }

  const lead = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    brandLink,
    email: data.email.toLowerCase(),
    niche: data.niche,
    package: data.package,
    source: "AIDrops Studio",
  };

  const webhook = process.env.LEADS_WEBHOOK_URL;

  try {
    if (webhook) {
      const destination = new URL(webhook);

      if (destination.protocol !== "https:") {
        throw new Error("Webhook must use HTTPS.");
      }

      const delivery = await fetch(destination, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(10000),
      });

      if (!delivery.ok) {
        throw new Error(
          `Webhook delivery failed: ${delivery.status}`
        );
      }
    } else {
      const directory = path.resolve(
        process.env.LEADS_DIRECTORY ||
          path.join(process.cwd(), ".studio-leads")
      );

      await mkdir(directory, {
        recursive: true,
        mode: 0o700,
      });

      await writeFile(
        path.join(directory, `${lead.id}.json`),
        JSON.stringify(lead, null, 2),
        {
          flag: "wx",
          mode: 0o600,
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your request has been received.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Lead delivery failed:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return NextResponse.json(
      {
        message:
          "We couldn't save your request. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
