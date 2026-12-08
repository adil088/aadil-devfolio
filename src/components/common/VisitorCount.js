"use client";

import { useEffect, useState } from "react";

import { usePathname } from "next/navigation";

import Eye from "@/svgs/Eye";

function getOrdinalSuffix(n) {
  const j = n % 10;
  const k = n % 100;
  if (k >= 11 && k <= 13) return "th";
  if (j === 1) return "st";
  if (j === 2) return "nd";
  if (j === 3) return "rd";
  return "th";
}

export default function VisitorCount() {
  const pathname = usePathname();
  const [visitors, setVisitors] = useState(null);
  const [failedPath, setFailedPath] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams({ path: pathname });
    let active = true;

    fetch(`/api/visitors?${params}`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load visitor count");
        return res.json();
      })
      .then((data) => {
        if (!Number.isInteger(data.visitors) || data.visitors < 0) {
          throw new Error("Invalid visitor count response");
        }
        if (active) {
          setVisitors(data.visitors);
          setFailedPath(null);
        }
      })
      .catch(() => {
        if (active) setFailedPath(pathname);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  return (
    <div className="border-secondary/20 mx-auto flex w-fit items-center gap-5 rounded-md border p-3">
      <div className="bg-accent dark:bg-accent h-10 w-10 rounded-md p-2">
        <Eye />
      </div>

      <p>
        {failedPath === pathname ? (
          "Visitor count unavailable"
        ) : (
          <>
            You are the{" "}
            <span className="font-semibold">
              {visitors ?? "..."}
              {visitors !== null && <sup>{getOrdinalSuffix(visitors)}</sup>}
            </span>{" "}
            visitor
          </>
        )}
      </p>
    </div>
  );
}
