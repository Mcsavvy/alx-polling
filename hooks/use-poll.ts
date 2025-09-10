"use client";

import { useState, useEffect } from "react";
import { Poll } from "@/types";

export function usePoll(pollId: string) {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pollId) return;

    const fetchPoll = async () => {
      try {
        setLoading(true);
        // TODO: Implement actual API call
        // Mock data for now
        const mockPoll: Poll = {
          id: pollId,
          title: "What's your favorite programming language?",
          description: "Help us understand the community's preferences",
          options: [
            { id: "1", text: "JavaScript", votes: 45 },
            { id: "2", text: "Python", votes: 38 },
            { id: "3", text: "TypeScript", votes: 32 },
            { id: "4", text: "Rust", votes: 20 },
            { id: "5", text: "Go", votes: 15 },
          ],
          totalVotes: 150,
          status: "active",
          createdBy: "user1",
          createdAt: new Date("2024-01-15"),
          updatedAt: new Date("2024-01-15"),
        };
        
        setTimeout(() => {
          setPoll(mockPoll);
          setLoading(false);
        }, 500);
      } catch (err) {
        setError("Failed to fetch poll");
        setLoading(false);
      }
    };

    fetchPoll();
  }, [pollId]);

  const vote = async (optionId: string) => {
    // TODO: Implement actual voting logic
    console.log("Voting for option:", optionId);
    return { success: false, error: "Not implemented" };
  };

  return { poll, loading, error, vote };
}
