import { createClient } from '@/lib/supabase/client';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { Poll, PollOption, Vote, User } from '@/types';

const supabase = createClient();

// User operations
export const userService = {
  async getCurrentUser(): Promise<User | null> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('Error fetching user:', error);
      return null;
    }

    return data;
  },

  async updateProfile(updates: Partial<User>): Promise<{ error: any }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: 'Not authenticated' };

    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', user.id);

    return { error };
  },
};

// Poll operations
export const pollService = {
  async createPoll(pollData: {
    title: string;
    description?: string;
    options: string[];
    expiresAt?: Date;
  }): Promise<{ data: Poll | null; error: any }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: null, error: 'Not authenticated' };

    const { data: poll, error: pollError } = await supabase
      .from('polls')
      .insert({
        title: pollData.title,
        description: pollData.description,
        created_by: user.id,
        expires_at: pollData.expiresAt,
      })
      .select()
      .single();

    if (pollError) return { data: null, error: pollError };

    // Insert poll options
    const optionsData = pollData.options.map(text => ({
      poll_id: poll.id,
      text,
    }));

    const { error: optionsError } = await supabase
      .from('poll_options')
      .insert(optionsData);

    if (optionsError) return { data: null, error: optionsError };

    return { data: poll, error: null };
  },

  async getPoll(id: string): Promise<{ data: Poll | null; error: any }> {
    const { data: poll, error: pollError } = await supabase
      .from('polls')
      .select(`
        *,
        poll_options (*),
        users!polls_created_by_fkey (name, email)
      `)
      .eq('id', id)
      .single();

    if (pollError) return { data: null, error: pollError };

    return { data: poll, error: null };
  },

  async getAllPolls(page = 1, limit = 10): Promise<{ data: Poll[]; error: any }> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data: polls, error } = await supabase
      .from('polls')
      .select(`
        *,
        poll_options (*),
        users!polls_created_by_fkey (name, email)
      `)
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) return { data: [], error };

    return { data: polls || [], error: null };
  },

  async getUserPolls(userId: string): Promise<{ data: Poll[]; error: any }> {
    const { data: polls, error } = await supabase
      .from('polls')
      .select(`
        *,
        poll_options (*),
        users!polls_created_by_fkey (name, email)
      `)
      .eq('created_by', userId)
      .order('created_at', { ascending: false });

    if (error) return { data: [], error };

    return { data: polls || [], error: null };
  },

  async updatePoll(id: string, updates: Partial<Poll>): Promise<{ error: any }> {
    const { error } = await supabase
      .from('polls')
      .update(updates)
      .eq('id', id);

    return { error };
  },

  async deletePoll(id: string): Promise<{ error: any }> {
    const { error } = await supabase
      .from('polls')
      .delete()
      .eq('id', id);

    return { error };
  },
};

// Vote operations
export const voteService = {
  async vote(pollId: string, optionId: string): Promise<{ error: any }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: 'Not authenticated' };

    const { error } = await supabase
      .from('votes')
      .insert({
        poll_id: pollId,
        option_id: optionId,
        user_id: user.id,
      });

    return { error };
  },

  async getUserVote(pollId: string): Promise<{ data: Vote | null; error: any }> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: null, error: 'Not authenticated' };

    const { data: vote, error } = await supabase
      .from('votes')
      .select('*')
      .eq('poll_id', pollId)
      .eq('user_id', user.id)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
      return { data: null, error };
    }

    return { data: vote, error: null };
  },

  async hasUserVoted(pollId: string): Promise<boolean> {
    const { data } = await this.getUserVote(pollId);
    return !!data;
  },
};
