import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function useContent(section: string, initialData: any) {
  const [content, setContent] = useState<any>(initialData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, [section]);

  const fetchContent = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('site_content')
        .select('content')
        .eq('section', section)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') { // not found
          console.error(`Error fetching content for ${section}:`, error);
        }
      } else if (data) {
        setContent({ ...initialData, ...data.content });
      }
    } catch (error) {
      console.error(`Error fetching content for ${section}:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateContent = async (newContent: any) => {
    try {
      const mergedContent = { ...content, ...newContent };
      setContent(mergedContent);

      const { error } = await supabase
        .from('site_content')
        .upsert({ 
          section, 
          content: mergedContent,
          updated_at: new Date().toISOString()
        }, { onConflict: 'section' });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error(`Error updating content for ${section}:`, error);
      throw error;
    }
  };

  return { content, updateContent, isLoading };
}
