"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, X, AlertCircle } from "lucide-react";
import { createPoll } from "@/lib/actions/polls";
import { CreatePollFormData } from "@/lib/validations";

interface PollOption {
  id: string;
  text: string;
}

interface FormState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

export function CreatePollForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    options: [
      { id: "1", text: "" },
      { id: "2", text: "" },
    ] as PollOption[],
  });
  const [formState, setFormState] = useState<FormState>({
    isLoading: false,
    error: null,
    success: false,
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ isLoading: true, error: null, success: false });
    
    // Prepare form data for server action
    const pollData: CreatePollFormData = {
      title: formData.title.trim(),
      description: formData.description.trim() || undefined,
      options: formData.options
        .map(option => option.text.trim())
        .filter(text => text.length > 0),
    };

    try {
      const result = await createPoll(pollData);
      
      if (!result.success) {
        setFormState({
          isLoading: false,
          error: result.error || "Failed to create poll",
          success: false,
        });
      } else {
        setFormState({
          isLoading: false,
          error: null,
          success: true,
        });
      }
    } catch (error) {
      console.error("Error creating poll:", error);
      setFormState({
        isLoading: false,
        error: "An unexpected error occurred",
        success: false,
      });
    }
  };

  const addOption = () => {
    if (formData.options.length >= 10) return;
    const newId = (formData.options.length + 1).toString();
    setFormData(prev => ({
      ...prev,
      options: [...prev.options, { id: newId, text: "" }]
    }));
  };

  const removeOption = (id: string) => {
    if (formData.options.length > 2) {
      setFormData(prev => ({
        ...prev,
        options: prev.options.filter(option => option.id !== id)
      }));
    }
  };

  const updateOption = (id: string, text: string) => {
    setFormData(prev => ({
      ...prev,
      options: prev.options.map(option =>
        option.id === id ? { ...option, text } : option
      )
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Poll</CardTitle>
        <CardDescription>
          Fill in the details to create your poll
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {formState.error && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              <AlertCircle className="h-4 w-4" />
              <span>{formState.error}</span>
            </div>
          )}

          {/* Success Message */}
          {formState.success && (
            <div className="flex items-center gap-2 p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
              <span>✓ Poll created successfully! Redirecting...</span>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">Poll Title</Label>
            <Input
              id="title"
              placeholder="Enter poll title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
              disabled={formState.isLoading}
              maxLength={200}
            />
            <p className="text-xs text-gray-500">
              {formData.title.length}/200 characters
            </p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Describe your poll"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              disabled={formState.isLoading}
              maxLength={500}
              rows={3}
            />
            <p className="text-xs text-gray-500">
              {formData.description.length}/500 characters
            </p>
          </div>

          <div className="space-y-4">
            <Label>Poll Options</Label>
            {formData.options.map((option, index) => (
              <div key={option.id} className="flex gap-2">
                <Input
                  placeholder={`Option ${index + 1}`}
                  value={option.text}
                  onChange={(e) => updateOption(option.id, e.target.value)}
                  required
                  disabled={formState.isLoading}
                  maxLength={100}
                />
                {formData.options.length > 2 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeOption(option.id)}
                    disabled={formState.isLoading}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addOption}
              className="w-full"
              disabled={formState.isLoading || formData.options.length >= 10}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Option
            </Button>
            <p className="text-xs text-gray-500">
              Minimum 2 options, maximum 10 options
            </p>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={formState.isLoading || formData.title.trim().length === 0 || formData.options.filter(opt => opt.text.trim().length > 0).length < 2}
          >
            {formState.isLoading ? "Creating Poll..." : "Create Poll"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
