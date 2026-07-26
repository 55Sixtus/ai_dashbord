import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  projectType: string;
  message: string;
  createdAt: string;
};

export function useMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) {
        const mapped = data.map(d => ({
          id: d.id,
          name: d.name,
          email: d.email,
          phone: d.phone,
          businessName: d.business_name,
          projectType: d.project_type,
          message: d.message,
          createdAt: d.created_at
        }));
        setMessages(mapped);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addMessage = async (message: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    try {
      const payload = {
        name: message.name,
        email: message.email,
        phone: message.phone,
        business_name: message.businessName,
        project_type: message.projectType,
        message: message.message
      };

      const { data, error } = await supabase
        .from('messages')
        .insert([payload])
        .select();

      if (error) throw error;
      if (data) {
        const newMsg = {
          id: data[0].id,
          name: data[0].name,
          email: data[0].email,
          phone: data[0].phone,
          businessName: data[0].business_name,
          projectType: data[0].project_type,
          message: data[0].message,
          createdAt: data[0].created_at
        };
        setMessages(prev => [newMsg, ...prev]);
      }
    } catch (error) {
      console.error('Error adding message to Supabase, adding locally:', error);
      const newMsg: ContactMessage = {
        ...message,
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      setMessages(prev => [newMsg, ...prev]);
    }
  };

  const deleteMessage = async (id: number) => {
    try {
      const { error } = await supabase
        .from('messages')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch (error) {
      console.error('Error deleting message in Supabase, deleting locally:', error);
      setMessages(prev => prev.filter(m => m.id !== id));
    }
  };

  return { messages, addMessage, deleteMessage, isLoading };
}
