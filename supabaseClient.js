import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL?.trim() ?? '';
const supabasePublishableKey = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '';

let supabase = null;
let supabaseConfigurationError = '';

if (!supabaseUrl || !supabasePublishableKey) {
  supabaseConfigurationError = 'Supabase reservation storage is not configured.';
} else {
  try {
    const parsedUrl = new URL(supabaseUrl);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.hostname !== 'localhost') {
      throw new Error('Supabase URL must use HTTPS.');
    }
    supabase = createClient(parsedUrl.origin, supabasePublishableKey);
  } catch (error) {
    console.error('Supabase could not be initialized:', error);
    supabaseConfigurationError = 'Supabase reservation storage could not be initialized.';
  }
}

export const supabaseAvailable = Boolean(supabase);

export async function saveReservationRequest(reservation) {
  if (!supabase) {
    return {
      error: new Error(supabaseConfigurationError || 'Supabase is unavailable.'),
      unavailable: true
    };
  }

  try {
    const { error } = await supabase
      .from('reservation_requests')
      .insert(reservation);

    return { error: error ?? null, unavailable: false };
  } catch (error) {
    return {
      error: error instanceof Error ? error : new Error('Reservation request failed.'),
      unavailable: false
    };
  }
}
