import DownloadCard from "app/components/download-card";
import Label from "app/components/label";
import Prose from "app/components/prose";
import UnderlineLink from "app/components/underline-link";
import styles from "./proot.module.scss";

const RELEASES = "https://github.com/BolajiOlajide/proot-releases/releases";

// Every release also carries the DMG as Proot.dmg, so this always points at
// the newest one.
const DOWNLOAD = `${RELEASES}/latest/download/Proot.dmg`;

const SCREENS = [
  {
    src: "/media/proot/memory.png",
    caption: "What's using memory, and a button to quit it",
    alt: "Proot's Memory tab: Sig in a ring showing 10 GB free, a 24-hour timeline, and apps sorted by memory with a quit button beside each.",
  },
  {
    src: "/media/proot/memory-trouble.png",
    caption: "When swap fills, the app that grew is named",
    alt: "Proot's Memory tab when swap is nearly full: Sig is worn out, and the iOS Simulators row says it grew 11 GB since 0:18.",
  },
  {
    src: "/media/proot/storage.png",
    caption: "Caches and leftovers that are safe to clear",
    alt: "Proot's Storage tab: Sig with 287 GB free, and a list of cleanable items such as iPhone debug files and Xcode build leftovers, with sizes.",
  },
];

// Shown beside the button when there is a published release; the page still
// works without it, so a failed lookup just leaves the version out.
async function latestVersion(): Promise<string | null> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/BolajiOlajide/proot-releases/releases/latest",
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return null;

    const release = await response.json();
    return typeof release.tag_name === "string" ? release.tag_name.replace(/^v/, "") : null;
  } catch {
    return null;
  }
}

export default async function Proot() {
  const version = await latestVersion();

  return (
    <div className={`container ${styles.body}`}>
      <section className={styles.gallery} aria-label="Screenshots">
        {SCREENS.map(({ src, caption, alt }) => (
          <figure key={src} className={styles.shot}>
            <img src={src} alt={alt} width={380} height={720} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className={styles.downloads} aria-label="Download">
        <DownloadCard
          platform="macOS"
          shape="circle"
          details="macOS 14 or later, Apple silicon and Intel. Notarized by Apple, and it updates itself."
          file="Proot.dmg"
          href={DOWNLOAD}
        />
        <div className={styles.free}>
          <img src="/media/proot/icon.png" alt="" width={88} height={88} className={styles.icon} />
          <p>
            Free, with no account and no tracking. The only thing Proot asks the
            internet is whether there's a newer version.
          </p>
        </div>
      </section>

      <p className={styles.meta}>
        {version && <>Version {version} · </>}
        <UnderlineLink href={RELEASES} tone="indigo" persistent>
          Release notes and older versions
        </UnderlineLink>
      </p>

      <div className={styles.details}>
        <div className={styles.detailsLabel}>
          <Label shape="square">Details</Label>
        </div>
        <Prose className={styles.prose}>
          <h2>What it does</h2>
          <ul>
            <li>
              <strong>Memory.</strong> Sig shrinks as free memory runs out. The list shows which
              apps hold the most, counting all their helper processes, with a button to quit each
              one. Booted iOS Simulators count as one row and shut down together.
            </li>
            <li>
              <strong>Storage.</strong> Explains what macOS calls System Data and clears what
              rebuilds itself: Xcode build leftovers, old iPhone debug files and Simulators, Gradle,
              Go and package manager caches, unused Docker images, big app caches, and installers
              left in Downloads. You see exactly what goes before anything does, and app caches
              wait until that app is closed.
            </li>
            <li>
              <strong>The last 24 hours.</strong> Hover the timeline, or use the arrow keys, to
              see how your Mac was doing at any point today and which apps were using the most
              memory then.
            </li>
            <li>
              <strong>Alerts, rarely.</strong> A notification only when swap is nearly full or
              the disk drops below 9% free. It names what grew, and for memory offers a button
              that quits it.
            </li>
          </ul>

          <h2>Installing</h2>
          <p>
            Open the DMG and drag Proot into Applications. On first launch a short welcome
            shows where Sig lives in the menu bar and asks whether Proot should open at login
            and send alerts.
          </p>
          <p>
            The first time you open the Storage tab, macOS asks whether Proot may look in your
            Downloads folder; it only checks for old installers there.
          </p>
        </Prose>
      </div>
    </div>
  );
}
