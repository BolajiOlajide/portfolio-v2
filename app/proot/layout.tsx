import { ReactNode } from "react";

import PageHero from "app/components/page-hero";
import { pageMetadata } from "misc/metadata";

export const metadata = pageMetadata({
  title: "Proot",
  description:
    "A free macOS menu bar app that shows what's using your Mac's memory, cleans up disk space safely, and only speaks up when your Mac is struggling.",
  path: "/proot",
  image: {
    url: "/media/proot/og.png",
    width: 1600,
    height: 900,
    alt: "Three views of Proot's menu bar window: storage that can be cleaned, apps using memory, and an alert when swap is nearly full.",
  },
});

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <PageHero
        index="04.2"
        title="Proot"
        description="A free menu bar app for macOS. Sig, a small dog, shows how your Mac is doing: what's using its memory, what's filling its disk, and what's safe to clear."
      />
      {children}
    </>
  );
};

export default layout;
