"use client";

import React, { useEffect, useState } from "react";

import { Link } from "next-view-transitions";
import Image from "next/image";

import Container from "../common/Container";

const AppleMusic = () => {
  const [song, setSong] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchRecentTrack = async () => {
      try {
        const res = await fetch("/api/apple-music");
        if (!res.ok) {
          throw new Error("Failed to fetch Apple Music data");
        }
        const data = await res.json();
        if (isMounted) setSong(data);
      } catch (error) {
        console.error("Error fetching Apple Music data:", error);
      }
    };

    fetchRecentTrack();

    return () => {
      isMounted = false;
    };
  }, []);

  const isOffline = !song || !song.hasTrack;
  const containerClass =
    "flex items-center gap-4 w-full space-x-3 p-3 rounded-md border transition-all bg-[#fbfbfb] text-primary dark:bg-primary dark:text-white shadow-acternity dark:shadow-acternity-white dark:border-2 shadow-[inset_0_0_2px_rgba(0,0,0,0.5)] dark:shadow-[inset_0_0_4px_rgba(255,255,255,0.5)]";

  if (isOffline) {
    return (
      <Container className={containerClass}>
        <Image
          src="/assets/apple-music.svg"
          alt="Apple Music"
          width={48}
          height={48}
          className="shrink-0 rounded-md"
        />
        <div className="flex min-w-0 flex-col">
          <p className="text-secondary truncate text-sm font-semibold">
            Offline
          </p>
          <p className="text-secondary truncate text-xs">
            No recently played music
          </p>
          <p className="text-secondary truncate text-xs">
            Music Activity unavailable
          </p>
        </div>
      </Container>
    );
  }

  return (
    <Link href={song.appleMusicUrl} target="_blank">
      <Container className={containerClass}>
        <Image
          src={song.albumImageUrl || "/assets/apple-music.svg"}
          alt={song.album}
          width={50}
          height={50}
          className="size-15 shrink-0 rounded-md"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="flex items-center gap-1 truncate text-xs text-gray-400">
            <span>
              <Image
                width={15}
                height={15}
                src="/assets/apple-music.svg"
                alt="Apple Music"
              />
            </span>{" "}
            Recently listened
          </p>
          <p className="truncate text-sm font-semibold">{song.title}</p>
          <p className="truncate text-xs text-gray-400">by {song.artist}</p>
        </div>
      </Container>
    </Link>
  );
};

export default AppleMusic;
