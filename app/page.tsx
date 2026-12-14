import { CompactEditorialHome } from "./components/CompactEditorialHome";

import { isFotorCampaignLive } from "./fotor-campaign";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#141414]">
      <CompactEditorialHome showFotor={isFotorCampaignLive(Date.now())} />
    </main>
  );
}
