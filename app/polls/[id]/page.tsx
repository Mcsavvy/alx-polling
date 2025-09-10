import { PollDetails } from "@/components/polls/poll-details";

interface PollPageProps {
  params: {
    id: string;
  };
}

export default function PollPage({ params }: PollPageProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <PollDetails pollId={params.id} />
    </div>
  );
}
