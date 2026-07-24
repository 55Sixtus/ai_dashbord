import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export type MediaItem = {
  id: number;
  name: string;
  type: string;
  url: string;
  created_at: string;
};

export function useMedia() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('media')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        // Table might not exist yet, fallback to empty array
        console.error('Error fetching media:', error);
      } else if (data) {
        setMediaItems(data as MediaItem[]);
      }
    } catch (error) {
      console.error('Error fetching media:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addMedia = async (item: Omit<MediaItem, 'id' | 'created_at'>) => {
    try {
      const { data, error } = await supabase
        .from('media')
        .insert([item])
        .select();

      if (error) throw error;
      if (data) {
        setMediaItems(prev => [data[0] as MediaItem, ...prev]);
      }
    } catch (error) {
      console.error('Error adding media:', error);
      throw error;
    }
  };

  const deleteMedia = async (id: number) => {
    try {
      const { error } = await supabase
        .from('media')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setMediaItems(prev => prev.filter(m => m.id !== id));
    } catch (error) {
      console.error('Error deleting media:', error);
    }
  };

  return { mediaItems, addMedia, deleteMedia, isLoading };
}
