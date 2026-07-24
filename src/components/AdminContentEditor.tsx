import React, { useState, useEffect } from 'react';
import { useContent } from '@/hooks/useContent';
import { Save } from 'lucide-react';

export function AdminContentEditor() {
  const [activeSection, setActiveSection] = useState('hero');
  const sections = ['hero', 'about', 'services', 'skills'];

  return (
    <div className="flex gap-6 h-full min-h-[500px]">
      <div className="w-48 flex flex-col gap-2 border-r border-gray-100 pr-4">
        {sections.map(sec => (
          <button 
            key={sec} 
            onClick={() => setActiveSection(sec)}
            className={`text-left px-4 py-2 rounded-lg font-medium transition-colors ${activeSection === sec ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            {sec.charAt(0).toUpperCase() + sec.slice(1)}
          </button>
        ))}
      </div>
      <div className="flex-1">
        <SectionEditor section={activeSection} />
      </div>
    </div>
  );
}

function SectionEditor({ section }: { section: string }) {
  const { content, updateContent, isLoading } = useContent(section, {});
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (content) {
      setJsonText(JSON.stringify(content, null, 2));
    }
  }, [content]);

  const handleSave = async () => {
    try {
      setError('');
      setSuccess(false);
      const parsed = JSON.parse(jsonText);
      await updateContent(parsed);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (e: any) {
      setError(e.message + ' (Did you run content_schema.sql in Supabase?)');
    }
  };

  if (isLoading) return <div>Loading content...</div>;

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-navy capitalize">{section} Content (JSON)</h3>
        <button 
          onClick={handleSave}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          <Save size={18} /> Save Changes
        </button>
      </div>
      {error && <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4 text-sm">{error}</div>}
      {success && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-4 text-sm">Successfully saved!</div>}
      <div className="bg-yellow-50 text-yellow-800 text-xs p-3 rounded-lg mb-4">
        <strong>Warning:</strong> Edit the JSON content carefully. Invalid JSON or missing keys may break the frontend rendering. <br/>
        <strong>Important:</strong> You must run the <code>supabase/content_schema.sql</code> script in your Supabase SQL Editor before you can save changes.
      </div>
      <textarea 
        className="flex-1 w-full border border-gray-200 rounded-lg p-4 font-mono text-sm bg-gray-50"
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
      />
    </div>
  );
}
