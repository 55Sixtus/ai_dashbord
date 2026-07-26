import React, { useState, useEffect } from 'react';
import { useContent } from '@/hooks/useContent';
import { DEFAULT_SECTION_CONTENT } from '@/data/defaultContent';
import { Save, RotateCcw, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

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
            className={`text-left px-4 py-2 rounded-lg font-medium transition-colors ${activeSection === sec ? 'bg-primary/10 text-primary font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            {sec.charAt(0).toUpperCase() + sec.slice(1)}
          </button>
        ))}
      </div>
      <div className="flex-1">
        <SectionEditor key={activeSection} section={activeSection} />
      </div>
    </div>
  );
}

function SectionEditor({ section }: { section: string }) {
  const defaultData = DEFAULT_SECTION_CONTENT[section] || {};
  const { content, updateContent, isLoading } = useContent(section, defaultData);
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showSqlInfo, setShowSqlInfo] = useState(false);

  useEffect(() => {
    const dataToDisplay = (content && Object.keys(content).length > 0) ? content : defaultData;
    setJsonText(JSON.stringify(dataToDisplay, null, 2));
  }, [content, section]);

  const handleSave = async () => {
    try {
      setError('');
      setSuccessMessage('');
      
      let parsed: any;
      try {
        parsed = JSON.parse(jsonText);
      } catch (err: any) {
        setError('Invalid JSON syntax: ' + err.message);
        return;
      }

      const res = await updateContent(parsed);
      if (res?.localOnly) {
        setSuccessMessage('Saved successfully to local storage! (Changes are active on your site)');
      } else {
        setSuccessMessage('Saved successfully and synced with Supabase!');
      }
      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (e: any) {
      setError('Save error: ' + (e?.message || 'Failed to update content'));
    }
  };

  const handleResetToDefault = () => {
    if (window.confirm(`Reset ${section} content back to original default JSON?`)) {
      setJsonText(JSON.stringify(defaultData, null, 2));
      setError('');
      setSuccessMessage('Reset to defaults. Click "Save Changes" to publish.');
    }
  };

  if (isLoading) return <div className="py-8 text-center text-gray-500">Loading {section} content...</div>;

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <div>
          <h3 className="text-lg font-bold text-navy capitalize">{section} Section Content (JSON)</h3>
          <p className="text-xs text-gray-500">Edit content strings, headlines, and links directly below.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetToDefault}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg font-medium text-xs flex items-center gap-1.5 transition-colors"
            title="Reset JSON to default template"
          >
            <RotateCcw size={14} /> Reset Defaults
          </button>
          <button 
            onClick={handleSave}
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3.5 rounded-xl mb-4 text-sm font-medium border border-red-100 flex items-center gap-2">
          <AlertTriangle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="bg-green-50 text-green-700 p-3.5 rounded-xl mb-4 text-sm font-medium border border-green-100 flex items-center gap-2">
          <CheckCircle2 size={18} className="shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <div className="bg-blue-50/70 border border-blue-100 text-blue-900 text-xs p-3.5 rounded-xl mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <Info size={16} className="text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">JSON Content Manager Active</p>
            <p className="mt-0.5 text-blue-800">
              Changes saved here update your live portfolio instantly.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowSqlInfo(!showSqlInfo)}
          className="text-xs text-blue-600 underline shrink-0 hover:text-blue-800"
        >
          {showSqlInfo ? 'Hide Supabase SQL Info' : 'Supabase SQL Setup Info'}
        </button>
      </div>

      {showSqlInfo && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs p-3.5 rounded-xl mb-4 space-y-2">
          <p className="font-bold">Database Persistence via Supabase:</p>
          <p>
            If you want site content changes to persist permanently in your remote Supabase PostgreSQL database across all devices, ensure you run the <code>supabase/content_schema.sql</code> script in your <strong>Supabase SQL Editor</strong>.
          </p>
          <p className="text-amber-800">
            <em>Note: Even without running the script, all edits work immediately in local storage mode!</em>
          </p>
        </div>
      )}

      <textarea 
        className="flex-1 w-full border border-gray-200 rounded-xl p-4 font-mono text-xs md:text-sm bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[350px]"
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}

