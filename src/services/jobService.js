import { supabase } from '../lib/supabase';

export async function getJobs(type = 'All') {
  let query = supabase
    .from('jobs')
    .select('id, title, description, type, media_url, created_at')
    .order('created_at', { ascending: false });

  if (type !== 'All') {
    query = query.eq('type', type);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}
