import { getTimelineEvents } from "@/lib/sanity";
import TimelineClient from "./timeline-client";

export const revalidate = 60;

export default async function TimelinePage() {
  const events = await getTimelineEvents();
  return <TimelineClient events={events} />;
}
