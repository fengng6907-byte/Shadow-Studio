"use client";

import dynamic from "next/dynamic";

const Workspace = dynamic(
  () => import("@/components/studio/workspace").then((m) => m.Workspace),
  { ssr: false }
);

export default function Home() {
  return <Workspace />;
}
