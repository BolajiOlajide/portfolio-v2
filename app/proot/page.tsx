import DownloadCard from "app/components/download-card";
import Label from "app/components/label";
import PageHero from "app/components/page-hero";
import Prose from "app/components/prose";
import UnderlineLink from "app/components/underline-link";
import BrewCommand from "./brew-command";
import styles from "./proot.module.scss";

const RELEASES = "https://github.com/BolajiOlajide/proot-releases/releases";

// Every release also carries the DMG as Proot.dmg, so this always points at
// the newest one.
const DOWNLOAD = `${RELEASES}/latest/download/Proot.dmg`;

const SCREENS = [
  {
    src: "/media/proot/memory.png",
    caption: "What's using memory, and what you haven't touched in hours",
    alt: "Proot's Memory tab: Sig in a ring showing 10 GB free, a 24-hour timeline, and apps sorted by memory with a quit button beside each. Xcode, at 9 GB, is marked not used for 5 hours.",
  },
  {
    src: "/media/proot/memory-trouble.png",
    caption: "When swap fills, the app that grew is named",
    alt: "Proot's Memory tab when swap is nearly full: Sig is worn out, and the iOS Simulators row says it grew 11 GB since 0:18.",
  },
  {
    src: "/media/proot/storage.png",
    caption: "What grew since you last looked, and what's safe to clear",
    alt: "Proot's Storage tab: Sig with 287 GB free, a note that 9 GB more is in use since Friday, mostly Xcode build leftovers, and a list of cleanable items with sizes.",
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
    <>
      <PageHero
        index="04.2"
        title="Proot"
        description="A free menu bar app for macOS. Sig, a small dog, shows how your Mac is doing: what's using its memory, what's filling its disk, and what's safe to clear."
      />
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

      <BrewCommand />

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
              one, and marks the ones you haven&apos;t used in hours. Booted iOS Simulators count
              as one row and shut down together.
            </li>
            <li>
              <strong>Storage.</strong> Explains what macOS calls System Data and clears what
              rebuilds itself: Xcode build leftovers, old iPhone debug files and Simulators, Gradle,
              Go and package manager caches, unused Docker images and big app caches. Installers
              left in Downloads and <code>node_modules</code> in projects untouched for months go
              to the Trash.
            </li>
            <li>
              <strong>What changed.</strong> Each day&apos;s scan is kept, so the Storage tab can
              say &ldquo;9 GB more in use since Friday&rdquo; and which item grew the most.
            </li>
            <li>
              <strong>Working flat out.</strong> A program stuck at full speed for ten minutes
              shows above the memory list, with a button to stop it. It&apos;s the usual reason a
              Mac runs hot and slow when memory looks fine.
            </li>
            <li>
              <strong>Alerts, rarely.</strong> A notification only when swap is nearly full, the
              disk drops below 9% free, or something has been stuck for twenty minutes. It names
              the cause, and for memory offers a button that fixes it.
            </li>
            <li>
              <strong>From anywhere.</strong> Click Sig in the menu bar, or press ⌃⌥P.
            </li>
            <li>
              <strong>Sig keeps you posted.</strong> He sniffs while Proot scans, digs while it
              cleans, and jumps when a cleanup is done.
            </li>
          </ul>

          <h2>Nothing is deleted without you</h2>
          <p>
            Proot only offers what it can explain, and starts unticked anything that would take
            more than a rebuild to bring back. Before anything goes you see exactly what, and how
            much. Caches wait until their app is closed, your own files go to the Trash so you can
            put them back, and Proot never touches anything that needs your password.
          </p>

          <h2>It says what it couldn&apos;t see</h2>
          <p>
            When macOS keeps part of a folder from Proot, its size reads &ldquo;4.1 GB+&rdquo;:
            at least that much, not exactly that much. Proot never guesses the rest.
          </p>

          <h2>Nothing leaves your Mac</h2>
          <p>
            There&apos;s no account, no analytics and no crash reporting. Everything Proot reads,
            including memory, apps, folders and history, stays on your Mac. It connects to the
            internet for exactly two things:
          </p>
          <ul>
            <li>
              <strong>Checking for updates.</strong> Proot downloads a small file listing the
              latest version from GitHub, where it&apos;s published. The request carries
              Proot&apos;s version number, and GitHub, like any website, sees your IP address.
              Nothing else is sent.
            </li>
            <li>
              <strong>Feedback you choose to send.</strong> Send Feedback… opens a form in your
              browser with Proot&apos;s version, your macOS version and your Mac&apos;s model
              filled in, so you can see what&apos;s sent before you send it.
            </li>
          </ul>

          <h2>Compared with what macOS has</h2>
          <table>
            <thead>
              <tr>
                <th />
                <th>Storage settings and Activity Monitor</th>
                <th>Proot</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>System Data</th>
                <td>One grey number with no breakdown</td>
                <td>Names what&apos;s inside, and clears what&apos;s safe</td>
              </tr>
              <tr>
                <th>Where space went</th>
                <td>Today&apos;s sizes only</td>
                <td>What grew since the last day it looked</td>
              </tr>
              <tr>
                <th>Memory</th>
                <td>Every process separately, in Activity Monitor</td>
                <td>One row per app with its helpers, and a quit button</td>
              </tr>
              <tr>
                <th>A stuck program</th>
                <td>Sort by CPU and work it out</td>
                <td>Flagged after ten minutes at full speed</td>
              </tr>
              <tr>
                <th>Where it lives</th>
                <td>Two apps to open</td>
                <td>The menu bar, or ⌃⌥P</td>
              </tr>
            </tbody>
          </table>
          <p>
            Want to know what System Data is before installing anything? Read{" "}
            <UnderlineLink href="/blog/what-is-system-data-on-mac" tone="indigo" persistent>
              What is System Data on a Mac, and what&apos;s safe to clear?
            </UnderlineLink>
          </p>

          <h2>Installing</h2>
          <p>
            Open the DMG and drag Proot into Applications, or install it with the Homebrew
            command above; Homebrew then leaves updates to Proot. On first launch a short welcome
            shows where Sig lives in the menu bar and asks whether Proot should open at login
            and send alerts.
          </p>
          <p>
            The first time you open the Storage tab, macOS asks whether Proot may look in your
            Downloads folder; it only checks for old installers there.
          </p>
          <p>
            Found a bug, or want Proot to do something it doesn&apos;t? Choose Send Feedback… from
            the ⋯ menu, or use the{" "}
            <UnderlineLink href="/proot/feedback" tone="indigo" persistent>
              feedback form
            </UnderlineLink>
            .
          </p>
        </Prose>
      </div>
    </div>
    </>
  );
}
