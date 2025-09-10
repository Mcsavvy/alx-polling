"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface PollDetailsProps {
  pollId: string;
}

interface PollOption {
  id: string;
  text: string;
  votes: number;
}

interface Poll {
  id: string;
  title: string;
  description: string;
  options: PollOption[];
  totalVotes: number;
  status: "active" | "closed";
  createdAt: string;
}

export function PollDetails({ pollId }: PollDetailsProps) {
  const [poll, setPoll] = useState<Poll | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [hasVoted, setHasVoted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch poll data from API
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
      createdAt: "2024-01-15",
    };

    setTimeout(() => {
      setPoll(mockPoll);
      setIsLoading(false);
    }, 500);
  }, [pollId]);

  const handleVote = async () => {
    if (!selectedOption || !poll) return;

    setIsLoading(true);
    
    // TODO: Submit vote to API
    console.log("Voting for option:", selectedOption);
    
    // Simulate API call
    setTimeout(() => {
      setHasVoted(true);
      setIsLoading(false);
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading poll...</p>
        </div>
      </div>
    );
  }

  if (!poll) {
    return (
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold text-gray-900">Poll not found</h2>
        <p className="text-gray-600 mt-2">The poll you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">{poll.title}</CardTitle>
              <CardDescription className="mt-2">{poll.description}</CardDescription>
            </div>
            <Badge variant={poll.status === "active" ? "default" : "secondary"}>
              {poll.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {poll.status === "active" && !hasVoted ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Cast your vote:</h3>
              {poll.options.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id={option.id}
                    name="poll-option"
                    value={option.id}
                    checked={selectedOption === option.id}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="h-4 w-4"
                  />
                  <label htmlFor={option.id} className="text-sm font-medium">
                    {option.text}
                  </label>
                </div>
              ))}
              <Button
                onClick={handleVote}
                disabled={!selectedOption || isLoading}
                className="w-full"
              >
                {isLoading ? "Submitting vote..." : "Submit Vote"}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Results:</h3>
              {poll.options.map((option) => {
                const percentage = poll.totalVotes > 0 
                  ? (option.votes / poll.totalVotes) * 100 
                  : 0;
                
                return (
                  <div key={option.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{option.text}</span>
                      <span>{option.votes} votes ({percentage.toFixed(1)}%)</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                );
              })}
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600">
                  Total votes: {poll.totalVotes}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
