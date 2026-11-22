import { Timeline } from "@/components/Timeline";
import { Yweet } from "@/types/yweet";
import { TimelineFeed } from "@/components/TimelineFeed";


const url = process.env.NEXT_PUBLIC_API_BASE_URL;

export default async function Home() {
  const data = await fetch(url + "/v1/timelines/public");
  const yweets = (await data.json()) as Yweet[];

  return (
    <Timeline>
      <TimelineFeed initialYweets={yweets}/>
    </Timeline>
  );
}