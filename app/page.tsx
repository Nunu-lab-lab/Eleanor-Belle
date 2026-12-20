import ComingSoon from "../components/ComingSoon";
import { SITE_LIVE } from "../lib/config";

export default function Home() {
  // Switch this in .env.local: NEXT_PUBLIC_SITE_LIVE=true
  if (!SITE_LIVE) {
    return <ComingSoon />;
  }

  // The full shop home page will go here later
  return (
    <main className="center-screen">
      <h1>Shop coming together...</h1>
    </main>
  );
}