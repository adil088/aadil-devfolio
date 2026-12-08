import { NextResponse } from "next/server";

import { Redis } from "@upstash/redis";
import crypto from "crypto";

const redis = Redis.fromEnv();

export async function GET(req) {
  try {
    const requestUrl = new URL(req.url);
    const { searchParams } = requestUrl;
    const path = searchParams.get("path") || "/";

    let visitorId = req.cookies.get("visitor_id")?.value;
    let isNewVisitor = false;

    if (!visitorId) {
      visitorId = crypto.randomUUID();
      isNewVisitor = true;
    }

    const visitorKey = `visitor:${path}:${visitorId}`;
    const countKey = `visits:${path}`;

    const firstVisit = await redis.set(visitorKey, 1, { nx: true });
    const visitors = firstVisit
      ? await redis.incr(countKey)
      : ((await redis.get(countKey)) ?? 0);

    const res = NextResponse.json({ visitors });

    if (isNewVisitor) {
      const domain =
        requestUrl.hostname === "aadil.site" ||
        requestUrl.hostname === "www.aadil.site"
          ? ".aadil.site"
          : undefined;

      res.cookies.set("visitor_id", visitorId, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 365, // 1 year
        ...(domain ? { domain } : {}),
      });
    }

    return res;
  } catch (err) {
    console.error("Failed to update visitor count:", err);
    return NextResponse.json(
      { error: "Visitor count is unavailable" },
      { status: 500 }
    );
  }
}
