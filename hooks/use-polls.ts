"use client";

import { useState, useEffect } from "react";
import { Poll } from "@/types";

export function usePolls() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // TODO: Implement actual API call
    const fetchPolls = async () => {
      try {
        setLoading(true);
        // Mock data for now
        const mockPolls: Poll[] = [
          {
            id: "1",
            title: "What's your favorite programming language?",
            description: "Help us understand the community's preferences",
            options: [
              { id: "1", text: "JavaScript", votes: 45 },
              { id: "2", text: "Python", votes: 38 },
              { id: "3", text: "TypeScript", votes: 32 },
            ],
            totalVotes: 115,
            status: "active",
            createdBy: "user1",
            createdAt: new Date("2024-01-15"),
            updatedAt: new Date("2024-01-15"),
          },
        ];
        
        setTimeout(() => {
          setPolls(mockPolls);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError("Failed to fetch polls");
        setLoading(false);
      }
    };

    fetchPolls();
  }, []);

  return { polls, loading, error, refetch: () => {} };
}
