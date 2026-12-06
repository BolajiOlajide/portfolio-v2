import PageHero from "app/components/page-hero";
import { pageMetadata } from "misc/metadata";
import FeedbackForm from "./form";

export const metadata = {
  ...pageMetadata({
    title: "Proot feedback",
    description: "Tell me what's working in Proot, what isn't, and what you'd like it to do.",
    path: "/proot/feedback",
  }),
  // Reached from inside the app; nothing here for search engines.
  robots: { index: false },
};

type Props = { searchParams: { version?: string; macos?: string; mac?: string } };

export default function ProotFeedback({ searchParams }: Props) {
  return (
    <>
      <PageHero
        index="04.2"
        title="Feedback"
        description="Something broken, confusing, or missing in Proot? Tell me here. I read everything."
      />
      <div className="container">
        <FeedbackForm
          version={searchParams.version ?? ""}
          macos={searchParams.macos ?? ""}
          mac={searchParams.mac ?? ""}
        />
      </div>
    </>
  );
}
