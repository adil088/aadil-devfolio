export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const developerToken = process.env.APPLE_MUSIC_DEVELOPER_TOKEN;
    const musicUserToken = process.env.APPLE_MUSIC_USER_TOKEN;
    const storefront =
      process.env.APPLE_MUSIC_STORE_FRONT?.trim().toLowerCase() || "us";

    if (!developerToken || !musicUserToken) {
      console.warn(
        "Apple Music is unavailable: configure APPLE_MUSIC_DEVELOPER_TOKEN and APPLE_MUSIC_USER_TOKEN."
      );
      return Response.json({ hasTrack: false });
    }

    const res = await fetch(
      `https://api.music.apple.com/v1/me/recent/played?limit=1&with=track&l=${storefront}`,
      {
        headers: {
          Authorization: `Bearer ${developerToken}`,
          "Music-User-Token": musicUserToken,
        },
        cache: "no-store",
      }
    );

    const body = await res.text();

    if (!res.ok) {
      console.error("Apple Music API error:", {
        status: res.status,
        body,
      });
      return Response.json({ hasTrack: false }, { status: 200 });
    }

    let recent;
    try {
      recent = JSON.parse(body);
    } catch {
      console.error("Apple Music returned a non-JSON response:", body);
      return Response.json({ hasTrack: false });
    }

    const track = recent?.data?.[0];
    if (!track) {
      return Response.json({ hasTrack: false });
    }

    const artworkUrl = track.attributes?.artwork?.url
      ?.replace("{w}", "300")
      ?.replace("{h}", "300");

    return Response.json({
      hasTrack: true,
      title: track.attributes?.name ?? "Unknown title",
      artist: track.attributes?.artistName ?? "Unknown artist",
      album: track.attributes?.albumName ?? "Unknown album",
      albumImageUrl: artworkUrl ?? null,
      appleMusicUrl:
        track.attributes?.url ??
        `https://music.apple.com/${storefront}/song/${track.id}`,
    });
  } catch (err) {
    console.error("Apple Music route error:", err);
    return Response.json({ hasTrack: false });
  }
}
