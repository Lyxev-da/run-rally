import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import gameCss from "@/clover/game.css?url";

const CloverGame = lazy(() => import("@/clover/App"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clover Roll — Lucky Clover Game" },
      { name: "description", content: "Roll for rare clovers, brew potions, forge charms and rebirth." },
      { property: "og:title", content: "Clover Roll — Lucky Clover Game" },
      { property: "og:description", content: "Roll for rare clovers, brew potions, forge charms and rebirth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: gameCss }],
  }),
  component: Index,
});

function GameFallback() {
  return (
    <main className="world" aria-busy="true">
      <div className="world-grid" aria-hidden="true" />
      <div className="world-glow" aria-hidden="true" />
    </main>
  );
}

function Index() {
  return (
    <ClientOnly fallback={<GameFallback />}>
      <Suspense fallback={<GameFallback />}>
        <CloverGame />
      </Suspense>
    </ClientOnly>
  );
}
