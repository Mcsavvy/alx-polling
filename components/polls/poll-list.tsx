"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

// Mock data - replace with actual data fetching
const mockPolls = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    description: "Help us understand the community's preferences",
    totalVotes: 150,
    createdAt: "2024-01-15",
    status: "active" as const,
  },
  {
    id: "2",
    title: "Best framework for web development?",
    description: "Share your thoughts on modern web frameworks",
    totalVotes: 89,
    createdAt: "2024-01-14",
    status: "active" as const,
  },
  {
    id: "3",
    title: "Remote work vs Office work",
    description: "What's your preferred work environment?",
    totalVotes: 203,
    createdAt: "2024-01-13",
    status: "closed" as const,
  },
];

export function PollList() {
  const [polls] = useState(mockPolls);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {polls.map((poll) => (
        <Card key={poll.id} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex justify-between items-start">
              <CardTitle className="text-lg">{poll.title}</CardTitle>
              <Badge variant={poll.status === "active" ? "default" : "secondary"}>
                {poll.status}
              </Badge>
            </div>
            <CardDescription>{poll.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Total Votes: {poll.totalVotes}</span>
                <span>Created: {poll.createdAt}</span>
              </div>
              <Link href={`/polls/${poll.id}`}>
                <Button className="w-full">
                  {poll.status === "active" ? "Vote Now" : "View Results"}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
