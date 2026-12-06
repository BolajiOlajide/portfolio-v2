import { ReactNode } from "react";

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

// Each page under /proot draws its own hero: the feedback form isn't the
// product page.
const layout = ({ children }: { children: ReactNode }) => <>{children}</>;

export default layout;
