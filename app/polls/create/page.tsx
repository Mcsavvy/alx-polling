import { CreatePollForm } from "@/components/polls/create-poll-form";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function CreatePollPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    redirect('/auth/login');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Create New Poll</h1>
          <p className="text-gray-600">
            Create a poll and share it with others to gather their opinions.
          </p>
        </div>
        <CreatePollForm />
      </div>
    </div>
  );
}
