import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import proj1 from '@/assets/images/portfolio_project_1_1783582155484.jpg';
import proj2 from '@/assets/images/portfolio_project_2_1783582168968.jpg';

export type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  tech: string[];
};

const initialProjects: Project[] = [
  {
    id: 1,
    title: "FinTech Dashboard",
    category: "Custom Web Apps",
    image: proj1,
    description: "A comprehensive financial dashboard for a startup.",
    tech: ["React", "Tailwind", "Supabase"],
  },
  {
    id: 2,
    title: "Luxe E-Commerce",
    category: "E-Commerce",
    image: proj2,
    description: "High-converting online store for a luxury brand.",
    tech: ["React", "Shopify", "Tailwind"],
  },
  {
    id: 3,
    title: "Corporate Hub",
    category: "Business",
    image: proj1,
    description: "Corporate website designed to generate qualified leads.",
    tech: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: 4,
    title: "Prime Real Estate",
    category: "Real Estate",
    image: proj2,
    description: "Property listing platform with advanced filtering.",
    tech: ["React", "Node.js", "PostgreSQL"],
  }
];

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        setProjects(data as Project[]);
      } else {
        // Seed initial projects if empty
        const projectsToInsert = initialProjects.map(p => {
          const { id, ...rest } = p;
          return rest;
        });
        
        const { data: insertedData, error: insertError } = await supabase
            .from('projects')
            .insert(projectsToInsert)
            .select();
            
        if (!insertError && insertedData) {
            setProjects(insertedData as Project[]);
        } else {
            setProjects(initialProjects);
        }
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
      setProjects(initialProjects);
    } finally {
      setIsLoading(false);
    }
  };

  const addProject = async (project: Omit<Project, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert([project])
        .select();

      if (error) throw error;
      if (data) {
        setProjects(prev => [data[0] as Project, ...prev]);
      }
    } catch (error) {
      console.error('Error adding project to Supabase, updating locally:', error);
      const newProject = { ...project, id: Date.now() };
      setProjects(prev => [newProject, ...prev]);
    }
  };

  const updateProject = async (id: number, updated: Partial<Project>) => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .update(updated)
        .eq('id', id)
        .select();

      if (error) throw error;
      if (data) {
        setProjects(prev => prev.map(p => p.id === id ? (data[0] as Project) : p));
      }
    } catch (error) {
      console.error('Error updating project in Supabase, updating locally:', error);
      setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
    }
  };

  const deleteProject = async (id: number) => {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting project in Supabase, deleting locally:', error);
      setProjects(prev => prev.filter(p => p.id !== id));
    }
  };

  return { projects, addProject, updateProject, deleteProject, isLoading };
}
