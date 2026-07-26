import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export type MediaItem = {
  id: number;
  name: string;
  type: string;
  url: string;
  created_at: string;
};

const DEFAULT_MEDIA: MediaItem[] = [
  {
    id: 101,
    name: "Blue Web Developer Resume",
    type: "image",
    url: "https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png",
    created_at: new Date().toISOString()
  },
  {
    id: 102,
    name: "Ezirim Sixtus Portrait",
    type: "image",
    url: "https://i.ibb.co/FkrYpFL8/5d8e81b8-b3da-4e31-94be-1b747d50d5b7.png",
    created_at: new Date().toISOString()
  }
];

export function useMedia() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() => {
    const cached = localStorage.getItem('media_items');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        return DEFAULT_MEDIA;
      }
    }
    return DEFAULT_MEDIA;
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMedia();
  }, []);

  const saveToLocalStorage = (items: MediaItem[]) => {
    try {
      localStorage.setItem('media_items', JSON.stringify(items));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  };

  const fetchMedia = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('media')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Note when fetching media from Supabase:', error.message);
      } else if (data && data.length > 0) {
        setMediaItems(data as MediaItem[]);
        saveToLocalStorage(data as MediaItem[]);
      }
    } catch (error) {
      console.warn('Error fetching media:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addMedia = async (item: Omit<MediaItem, 'id' | 'created_at'>) => {
    const newItem: MediaItem = {
      ...item,
      id: Date.now(),
      created_at: new Date().toISOString()
    };

    setMediaItems(prev => {
      const updated = [newItem, ...prev];
      saveToLocalStorage(updated);
      return updated;
    });

    try {
      const { data, error } = await supabase
        .from('media')
        .insert([{ name: item.name, type: item.type, url: item.url }])
        .select();

      if (!error && data && data[0]) {
        setMediaItems(prev => {
          const replaced = prev.map(m => m.id === newItem.id ? (data[0] as MediaItem) : m);
          saveToLocalStorage(replaced);
          return replaced;
        });
      }
    } catch (error) {
      console.warn('Media saved locally (Supabase not available):', error);
    }
  };

  const deleteMedia = async (id: number) => {
    // Immediately remove from UI and LocalStorage
    setMediaItems(prev => {
      const filtered = prev.filter(m => m.id !== id);
      saveToLocalStorage(filtered);
      return filtered;
    });

    try {
      const { error } = await supabase
        .from('media')
        .delete()
        .eq('id', id);

      if (error) {
        console.warn('Delete in Supabase note:', error.message);
      }
    } catch (error) {
      console.warn('Delete processed locally:', error);
    }
    return true;
  };

  return { mediaItems, addMedia, deleteMedia, isLoading };
}

