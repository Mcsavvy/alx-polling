import { UserPolls } from "@/components/polls/user-polls";
import { UserStats } from "@/components/layout/user-stats";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UserPolls />
        </div>
        <div>
          <UserStats />
        </div>
      </div>
    </div>
  );
}
