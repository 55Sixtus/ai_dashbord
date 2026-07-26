import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { DEFAULT_SECTION_CONTENT } from '@/data/defaultContent';

export function useContent(section: string, initialData: any) {
  const fallbackData = (initialData && Object.keys(initialData).length > 0)
    ? initialData
    : (DEFAULT_SECTION_CONTENT[section] || {});

  const [content, setContent] = useState<any>(fallbackData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, [section]);

  const fetchContent = async () => {
    setIsLoading(true);
    try {
      // Check local storage cache first
      const cached = localStorage.getItem(`site_content_${section}`);
      let currentData = fallbackData;
      if (cached) {
        try {
          currentData = { ...fallbackData, ...JSON.parse(cached) };
          setContent(currentData);
        } catch {
          // ignore parsing errors
        }
      }

      const { data, error } = await supabase
        .from('site_content')
        .select('content')
        .eq('section', section)
        .single();

      if (error) {
        if (error.code !== 'PGRST116') { // not found
          console.warn(`Note when fetching content for ${section}:`, error.message);
        }
      } else if (data && data.content) {
        const merged = { ...fallbackData, ...data.content };
        setContent(merged);
        localStorage.setItem(`site_content_${section}`, JSON.stringify(merged));
      }
    } catch (error) {
      console.warn(`Error fetching content for ${section}:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateContent = async (newContent: any) => {
    const mergedContent = { ...content, ...newContent };
    setContent(mergedContent);
    localStorage.setItem(`site_content_${section}`, JSON.stringify(mergedContent));

    try {
      const { error } = await supabase
        .from('site_content')
        .upsert({ 
          section, 
          content: mergedContent,
          updated_at: new Date().toISOString()
        }, { onConflict: 'section' });

      if (error) {
        console.warn(`Supabase update failed for ${section} (stored locally):`, error.message);
        return { success: true, localOnly: true, error: error.message };
      }
      return { success: true, localOnly: false };
    } catch (error: any) {
      console.warn(`Error updating content for ${section} (stored locally):`, error);
      return { success: true, localOnly: true, error: error?.message || 'Supabase disconnected' };
    }
  };

  return { content, updateContent, isLoading };
}

