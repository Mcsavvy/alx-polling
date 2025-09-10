"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

// Mock data - replace with actual data fetching
const mockUserPolls = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    totalVotes: 150,
    createdAt: "2024-01-15",
    status: "active" as const,
  },
  {
    id: "2",
    title: "Best framework for web development?",
    totalVotes: 89,
    createdAt: "2024-01-14",
    status: "active" as const,
  },
  {
    id: "3",
    title: "Remote work vs Office work",
    totalVotes: 203,
    createdAt: "2024-01-13",
    status: "closed" as const,
  },
];

export function UserPolls() {
  const [polls] = useState(mockUserPolls);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Polls</CardTitle>
        <CardDescription>
          Manage and view your created polls
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {polls.map((poll) => (
            <div key={poll.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-semibold">{poll.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                  <span>{poll.totalVotes} votes</span>
                  <span>Created: {poll.createdAt}</span>
                  <Badge variant={poll.status === "active" ? "default" : "secondary"}>
                    {poll.status}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/polls/${poll.id}`}>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </Link>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/polls/create">
            <Button className="w-full">Create New Poll</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
