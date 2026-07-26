import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, MessageSquare, LogOut, Settings, Plus, Trash2, Edit, ExternalLink, X, ImagePlus, Link as LinkIcon, FileVideo, Image as ImageIcon, Copy, Check, FileText, Download, Home, ArrowLeft } from 'lucide-react';
import logo from '@/assets/images/sixtus_tech_hub_logo_1783582131935.jpg';
import { useProjects, Project } from '@/hooks/useProjects';
import { useMessages } from '@/hooks/useMessages';
import { useMedia } from '@/hooks/useMedia';
import { AdminContentEditor } from '@/components/AdminContentEditor';
import proj1 from '@/assets/images/portfolio_project_1_1783582155484.jpg';

export function Admin() {
  const [activeTab, setActiveTab] = useState('projects');
  const [session, setSession] = useState<any>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const { projects, addProject, updateProject, deleteProject } = useProjects();
  const { messages, deleteMessage } = useMessages();
  const { mediaItems, addMedia, deleteMedia } = useMedia();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [confirmDeleteMediaId, setConfirmDeleteMediaId] = useState<number | null>(null);
  const [confirmDeleteProjectId, setConfirmDeleteProjectId] = useState<number | null>(null);
  const [confirmDeleteMessageId, setConfirmDeleteMessageId] = useState<number | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const isLocalAdmin = localStorage.getItem('local_admin_auth') === 'true';
    if (isLocalAdmin) {
      setSession({ user: { email: 'admin@sixtustechhub.com' } });
      setIsCheckingSession(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error && error.message.toLowerCase().includes('invalid api key')) {
        // Fallback to local admin session if API key is invalid
        localStorage.setItem('local_admin_auth', 'true');
        setSession({ user: { email: 'admin@sixtustechhub.com' } });
        setIsCheckingSession(false);
        return;
      }
      setSession(session);
      setIsCheckingSession(false);
      if (!session) {
        navigate('/login');
      }
    }).catch(() => {
      setIsCheckingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const isLocal = localStorage.getItem('local_admin_auth') === 'true';
      if (isLocal) return;

      setSession(session);
      if (!session) {
        navigate('/login');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const [mediaFormData, setMediaFormData] = useState({
    name: '',
    type: 'image', // 'image', 'video', 'link'
    url: ''
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Custom Web Apps',
    description: '',
    tech: '',
    image: proj1,
  });

  const handleLogout = async () => {
    localStorage.removeItem('local_admin_auth');
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore if supabase error
    }
    navigate('/');
  };

  const handleOpenModal = (project?: Project) => {
    if (project) {
      setEditingId(project.id);
      setFormData({
        title: project.title,
        category: project.category,
        description: project.description,
        tech: project.tech.join(', '),
        image: project.image,
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '',
        category: 'Custom Web Apps',
        description: '',
        tech: '',
        image: proj1,
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    const projectData = {
      title: formData.title,
      category: formData.category,
      description: formData.description,
      tech: formData.tech.split(',').map(t => t.trim()).filter(Boolean),
      image: formData.image,
    };

    if (editingId) {
      updateProject(editingId, projectData);
    } else {
      addProject(projectData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    deleteProject(id);
    setConfirmDeleteProjectId(null);
  };

  const tabs = [
    { id: 'projects', label: 'Portfolio Projects', icon: <FolderKanban size={20} /> }, { id: 'content', label: 'Site Content', icon: <FileText size={20} /> },
    { id: 'media', label: 'Media Library', icon: <ImagePlus size={20} /> },
    { id: 'messages', label: 'Contact Messages', icon: <MessageSquare size={20} /> },
    { id: 'settings', label: 'Site Settings', icon: <Settings size={20} /> },
  ];

  if (isCheckingSession) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!session) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-navy text-white p-6 flex flex-col fixed h-full">
        <div className="flex items-center gap-3 mb-6">
          <img src={logo} alt="Logo" className="w-8 h-8 rounded" />
          <span className="font-heading font-bold text-lg">Admin Panel</span>
        </div>

        <Link
          to="/"
          className="flex items-center gap-2.5 px-4 py-2.5 mb-6 text-sm font-medium text-white/80 bg-white/10 hover:bg-white/20 hover:text-white rounded-xl transition-all"
        >
          <Home size={18} className="text-primary-light shrink-0" />
          <span>Return to Home</span>
        </Link>
        
        <nav className="flex-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === tab.id ? 'bg-primary text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {tab.icon}
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors mt-auto"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-navy capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your website content</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="bg-white hover:bg-gray-100 text-navy border border-gray-200 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm"
            >
              <ArrowLeft size={16} /> Return to Home
            </Link>
            {activeTab === 'projects' && (
              <button onClick={() => handleOpenModal()} className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm">
                <Plus size={18} /> Add Project
              </button>
            )}
            {activeTab === 'media' && (
              <button onClick={() => setIsMediaModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm">
                <Plus size={18} /> Upload Media
              </button>
            )}
          </div>
        </header>

        {localStorage.getItem('local_admin_auth') === 'true' && (
          <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl text-sm flex items-start gap-3">
            <div className="p-1 bg-amber-100 rounded-lg">
              <Settings className="text-amber-700" size={18} />
            </div>
            <div>
              <p className="font-bold">Local Admin Mode Active (Supabase Disconnected or Invalid API Key)</p>
              <p className="mt-1 text-xs text-amber-700 leading-relaxed">
                You are currently accessing the admin dashboard in local bypass mode. All changes work directly in your browser. To sync live with your Supabase database, ensure your <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> are correctly set in Netlify environment variables and re-deployed.
              </p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[500px]">
          {activeTab === 'projects' && (
            <div>
              {projects.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                  <FolderKanban size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>No projects found. Click "Add Project" to create one.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project) => (
                    <div key={project.id} className="border border-gray-100 rounded-xl overflow-hidden group">
                      <div className="h-48 relative overflow-hidden bg-gray-100">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-2 right-2 flex gap-2 transition-opacity items-center">
                          <button onClick={() => handleOpenModal(project)} className="bg-white p-2 rounded-lg shadow-md hover:text-primary transition-colors border border-gray-100" title="Edit Project">
                            <Edit size={16} />
                          </button>
                          {confirmDeleteProjectId === project.id ? (
                            <div className="flex items-center gap-1 bg-red-600 text-white px-2 py-1 rounded-lg text-xs font-semibold shadow-md">
                              <span>Delete?</span>
                              <button 
                                onClick={() => handleDelete(project.id)}
                                className="bg-white text-red-600 hover:bg-red-50 px-2 py-0.5 rounded text-xs font-bold transition-colors"
                              >
                                Yes
                              </button>
                              <button 
                                onClick={() => setConfirmDeleteProjectId(null)}
                                className="text-white/80 hover:text-white px-1 text-xs"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <button onClick={() => setConfirmDeleteProjectId(project.id)} className="bg-white p-2 rounded-lg shadow-md hover:text-red-500 transition-colors border border-gray-100" title="Delete Project">
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50/50">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-navy truncate">{project.title}</h4>
                          <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-1 rounded">
                            {project.category}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {project.tech.map((t, i) => (
                            <span key={i} className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-600">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {activeTab === 'messages' && (
            <div>
              {messages.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                  <MessageSquare size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>No messages yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map(msg => (
                    <div key={msg.id} className="border border-gray-200 rounded-xl p-6 bg-white shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-bold text-lg text-navy">{msg.name}</h4>
                          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{msg.projectType}</span>
                        </div>
                        <p className="text-gray-700 whitespace-pre-wrap mb-4">{msg.message}</p>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
                          <p><span className="font-semibold text-gray-700">Email:</span> {msg.email}</p>
                          {msg.phone && <p><span className="font-semibold text-gray-700">Phone:</span> {msg.phone}</p>}
                          {msg.businessName && <p><span className="font-semibold text-gray-700">Business:</span> {msg.businessName}</p>}
                          <p><span className="font-semibold text-gray-700">Received:</span> {new Date(msg.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      {confirmDeleteMessageId === msg.id ? (
                        <div className="flex items-center gap-1 bg-red-600 text-white px-2 py-1 rounded-lg text-xs font-semibold shadow-md">
                          <span>Delete?</span>
                          <button 
                            onClick={() => {
                              deleteMessage(msg.id);
                              setConfirmDeleteMessageId(null);
                            }}
                            className="bg-white text-red-600 hover:bg-red-50 px-2 py-0.5 rounded text-xs font-bold transition-colors"
                          >
                            Yes
                          </button>
                          <button 
                            onClick={() => setConfirmDeleteMessageId(null)}
                            className="text-white/80 hover:text-white px-1 text-xs"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setConfirmDeleteMessageId(msg.id)}
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                          title="Delete message"
                        >
                          <Trash2 size={20} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {activeTab === 'media' && (
            <div>
              {mediaItems.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                  <ImagePlus size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>No media found. Click "Upload Media" to add images, videos, or links.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mediaItems.map(item => (
                    <div key={item.id} className="border border-gray-100 rounded-xl overflow-hidden group bg-white shadow-sm hover:shadow-md transition-all">
                      <div className="h-40 relative overflow-hidden bg-gray-100 flex items-center justify-center">
                        {item.type === 'image' && (
                          <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                        )}
                        {item.type === 'video' && (
                          <div className="flex flex-col items-center text-gray-400">
                            <FileVideo size={48} />
                            <span className="text-xs mt-2 truncate w-40 text-center px-4">{item.url}</span>
                          </div>
                        )}
                        {item.type === 'link' && (
                          <div className="flex flex-col items-center text-gray-400">
                            <LinkIcon size={48} />
                            <span className="text-xs mt-2 truncate w-40 text-center px-4">{item.url}</span>
                          </div>
                        )}
                        <div className="absolute top-2 right-2 flex gap-2 items-center">
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(item.url);
                              setCopiedId(item.id);
                              setTimeout(() => setCopiedId(null), 2000);
                            }} 
                            className="bg-white/90 backdrop-blur p-2 rounded-lg shadow-md hover:text-primary transition-colors border border-gray-100 text-gray-600" 
                            title="Copy URL"
                          >
                            {copiedId === item.id ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                          </button>
                          {confirmDeleteMediaId === item.id ? (
                            <div className="flex items-center gap-1 bg-red-600 text-white px-2 py-1 rounded-lg text-xs font-semibold shadow-lg animate-fade-in">
                              <span>Delete?</span>
                              <button 
                                onClick={async () => {
                                  await deleteMedia(item.id);
                                  setConfirmDeleteMediaId(null);
                                }}
                                className="bg-white text-red-600 hover:bg-red-50 px-2 py-0.5 rounded text-xs font-bold transition-colors"
                              >
                                Yes
                              </button>
                              <button 
                                onClick={() => setConfirmDeleteMediaId(null)}
                                className="text-white/80 hover:text-white px-1 text-xs"
                                title="Cancel"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => setConfirmDeleteMediaId(item.id)} 
                              className="bg-white/90 backdrop-blur p-2 rounded-lg shadow-md hover:bg-red-50 hover:text-red-600 transition-colors border border-gray-100 text-gray-600" 
                              title="Delete Media"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50/50">
                        <div className="flex items-center gap-2 mb-1">
                          {item.type === 'image' && <ImageIcon size={14} className="text-gray-500" />}
                          {item.type === 'video' && <FileVideo size={14} className="text-gray-500" />}
                          {item.type === 'link' && <LinkIcon size={14} className="text-gray-500" />}
                          <span className="text-xs font-semibold text-gray-500 uppercase">{item.type}</span>
                        </div>
                        <h4 className="font-bold text-navy truncate" title={item.name}>{item.name}</h4>
                        <p className="text-xs text-gray-400 mt-1">{new Date(item.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {activeTab === 'content' && (
            <AdminContentEditor />
          )}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-8">
               <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                 <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
                   <FileText className="text-primary" size={20} /> CV / Resume Management
                 </h3>
                 <p className="text-sm text-gray-500 mb-4">
                   Manage your downloadable CV link. By default, visitors can download your CV from the Hero section, About section, Navbar, and view it interactively at <a href="/cv" target="_blank" className="text-primary underline">/cv</a>.
                 </p>
                 <div className="space-y-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">CV File / External URL</label>
                     <input 
                       type="text" 
                       className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 focus:bg-white" 
                       defaultValue="https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png" 
                       placeholder="e.g. https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png" 
                     />
                     <span className="text-xs text-gray-400 mt-1 block">Active CV image link: <code>https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png</code></span>
                   </div>
                   <div className="flex items-center gap-3 pt-2">
                     <a 
                       href="https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png" 
                       download="Ezirim_Sixtus_CV.png" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium text-sm inline-flex items-center gap-2 transition-colors"
                     >
                       <Download size={16} /> Test Download CV
                     </a>
                     <a 
                       href="/cv" 
                       target="_blank" 
                       className="bg-gray-100 hover:bg-gray-200 text-navy px-4 py-2 rounded-lg font-medium text-sm inline-flex items-center gap-2 transition-colors border border-gray-200"
                     >
                       <ExternalLink size={16} /> Open /cv Page
                     </a>
                   </div>
                 </div>
               </div>

               <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                 <h3 className="text-lg font-bold text-navy mb-4">SEO & Branding</h3>
                 <div className="space-y-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Site Title</label>
                     <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2" defaultValue="Sixtus Tech Hub" />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Site Description</label>
                     <textarea className="w-full border border-gray-200 rounded-lg px-3 py-2" rows={3} defaultValue="We Design. You Grow. Everywhere."></textarea>
                   </div>
                   <button className="bg-navy text-white px-4 py-2 rounded-lg font-medium">Save Settings</button>
                 </div>
               </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
            <h2 className="text-xl font-bold text-navy mb-6">
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h2>
            <form onSubmit={handleSaveProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  required
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2"
                >
                  <option>Business</option>
                  <option>E-Commerce</option>
                  <option>Custom Web Apps</option>
                  <option>Real Estate</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  required
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2" 
                  rows={3}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Technologies (comma-separated)</label>
                <input 
                  required
                  type="text" 
                  value={formData.tech}
                  onChange={e => setFormData({...formData, tech: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2" 
                  placeholder="React, Tailwind, Node.js"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Image</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setFormData({...formData, image: reader.result as string});
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" 
                />
                {formData.image && (
                  <div className="mt-2 h-20 w-32 relative rounded overflow-hidden bg-gray-100">
                    <img src={formData.image} alt="Preview" className="object-cover w-full h-full" />
                  </div>
                )}
              </div>
              <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors mt-4">
                {editingId ? 'Save Changes' : 'Add Project'}
              </button>
            </form>
          </div>
        </div>
      )}
      {/* Media Modal */}
      {isMediaModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 relative">
            <button 
              onClick={() => setIsMediaModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
            <h2 className="text-xl font-bold text-navy mb-6">Upload Media</h2>
            <form 
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  await addMedia({
                    name: mediaFormData.name,
                    type: mediaFormData.type,
                    url: mediaFormData.url
                  });
                  setIsMediaModalOpen(false);
                  setMediaFormData({ name: '', type: 'image', url: '' });
                } catch (err: any) {
                  console.error(err);
                  alert(`Error adding media: ${err.message || 'Unknown error'}. \n\nMake sure you have run the media_schema.sql script in your Supabase SQL Editor to create the media table!`);
                }
              }} 
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Media Name</label>
                <input 
                  required
                  type="text" 
                  value={mediaFormData.name}
                  onChange={e => setMediaFormData({...mediaFormData, name: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2" 
                  placeholder="e.g. Hero Background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select 
                  value={mediaFormData.type}
                  onChange={e => setMediaFormData({...mediaFormData, type: e.target.value, url: ''})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2"
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                  <option value="link">External Link</option>
                </select>
              </div>
              
              {mediaFormData.type === 'link' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">External URL</label>
                  <input 
                    required
                    type="url" 
                    value={mediaFormData.url}
                    onChange={e => setMediaFormData({...mediaFormData, url: e.target.value})}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2" 
                    placeholder="https://..."
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Upload File (Max 5MB)</label>
                  <input 
                    required={!mediaFormData.url}
                    type="file" 
                    accept={mediaFormData.type === 'image' ? 'image/*' : 'video/*'}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setMediaFormData({...mediaFormData, url: reader.result as string});
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" 
                  />
                  {mediaFormData.url && mediaFormData.type === 'image' && (
                    <div className="mt-2 h-20 w-32 relative rounded overflow-hidden bg-gray-100">
                      <img src={mediaFormData.url} alt="Preview" className="object-cover w-full h-full" />
                    </div>
                  )}
                  {mediaFormData.url && mediaFormData.type === 'video' && (
                    <div className="mt-2 text-sm text-green-600 font-medium">
                      Video file selected
                    </div>
                  )}
                </div>
              )}
              
              <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors mt-4">
                Upload
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
