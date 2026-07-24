export type Project = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  technologies: string[];
  live_url?: string;
  case_study_url?: string;
  created_at: string;
};

export type Testimonial = {
  id: string;
  client_name: string;
  client_business: string;
  review: string;
  rating: number;
  image_url?: string;
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  business_name?: string;
  project_type: string;
  budget?: string;
  message: string;
  created_at: string;
};
