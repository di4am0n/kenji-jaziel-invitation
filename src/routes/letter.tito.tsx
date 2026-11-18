import { createFileRoute } from "@tanstack/react-router";
import { GodparentLetter } from "@/components/letter/GodparentLetter";

export const Route = createFileRoute("/letter/tito")({
  head: () => ({
    meta: [
      { title: "A letter from Kenji to my future Ninong" },
      { name: "description", content: "A sweet letter from baby Kenji Jaziel asking you to be his Ninong." },
      { property: "og:title", content: "Dear Tito, will you be my Ninong?" },
      { property: "og:description", content: "A little letter from baby Kenji Jaziel, just for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <GodparentLetter kind="tito" />,
});
