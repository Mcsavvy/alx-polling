"use server";

import { createClient } from "@/lib/supabase/server";
import { createPollSchema, type CreatePollFormData } from "@/lib/validations";
import { redirect } from "next/navigation";

export async function createPoll(formData: CreatePollFormData) {
  const supabase = await createClient();
  
  // Get the current user
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return {
      success: false,
      error: "You must be logged in to create a poll",
    };
  }

  // Validate the form data
  const validationResult = createPollSchema.safeParse(formData);
  if (!validationResult.success) {
    return {
      success: false,
      error: "Invalid form data",
      details: validationResult.error.errors,
    };
  }

  const validatedData = validationResult.data;

  try {
    // Create the poll
    const { data: poll, error: pollError } = await supabase
      .from('polls')
      .insert({
        title: validatedData.title,
        description: validatedData.description,
        created_by: user.id,
        expires_at: validatedData.expiresAt,
      })
      .select()
      .single();

    if (pollError) {
      console.error('Error creating poll:', pollError);
      return {
        success: false,
        error: "Failed to create poll",
      };
    }

    // Create poll options
    const optionsData = validatedData.options.map(text => ({
      poll_id: poll.id,
      text,
    }));

    const { error: optionsError } = await supabase
      .from('poll_options')
      .insert(optionsData);

    if (optionsError) {
      console.error('Error creating poll options:', optionsError);
      return {
        success: false,
        error: "Failed to create poll options",
      };
    }

    // Redirect to the poll page
    redirect(`/polls/${poll.id}`);
  } catch (error) {
    console.error('Unexpected error creating poll:', error);
    return {
      success: false,
      error: "An unexpected error occurred",
    };
  }
}
