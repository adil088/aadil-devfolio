import { NextResponse } from "next/server";
import { githubConfig } from "@/config/Github";

export async function GET() {
  try {
    const res = await fetch(
      `${githubConfig.apiUrl}/${encodeURIComponent(githubConfig.username)}`,
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch GitHub contributions" },
        { status: res.status }
      );
    }

    const data = await res.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("GitHub contributions proxy error:", error);

    return NextResponse.json(
      { error: "Failed to fetch GitHub contributions" },
      { status: 500 }
    );
  }
}