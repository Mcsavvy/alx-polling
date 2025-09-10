"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function UserStats() {
  // Mock data - replace with actual data fetching
  const stats = {
    totalPolls: 12,
    totalVotes: 1250,
    activePolls: 3,
    closedPolls: 9,
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
          <CardDescription>
            Your polling activity overview
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Polls</span>
            <span className="font-semibold">{stats.totalPolls}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Votes</span>
            <span className="font-semibold">{stats.totalVotes}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Active Polls</span>
            <span className="font-semibold">{stats.activePolls}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Closed Polls</span>
            <span className="font-semibold">{stats.closedPolls}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
