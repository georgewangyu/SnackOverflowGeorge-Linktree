const startsAt = Date.parse("2026-12-14T06:49:00Z");
const endsAt = startsAt + 168 * 60 * 60 * 1000;

export function isFotorCampaignLive(now: number) {
  return now >= startsAt && now < endsAt;
}
