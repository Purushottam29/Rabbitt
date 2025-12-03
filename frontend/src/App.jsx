import React, { useState } from 'react';
import InputSection from './components/InputSection';
import OutputDashboard from './components/OutputDashboard';
import MockExportModal from './components/MockExportModal';
import Sidebar from './components/Sidebar';
import NewProjectModal from './components/NewProjectModal';
import UploadSelection from './components/UploadSelection';
import ErrorBoundary from './components/ErrorBoundary';
import { Button } from './components/ui/button';
import { Bot, Share2, Menu, Loader2 } from 'lucide-react';
import axios from 'axios';

function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showInput, setShowInput] = useState(false);

  // State for Sidebar
  const [chats, setChats] = useState([
    { id: '1', title: 'Project ideas for AI show' },
    { id: '2', title: 'Git stash restore guide' },
  ]);
  const [projects, setProjects] = useState([
    { id: 'p1', name: 'Rabbitt' },
    { id: 'p2', name: 'BugTrace' },
  ]);
  const [activeId, setActiveId] = useState(null);

  const handleExtract = async (input) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const formData = new FormData();

      if (typeof input === 'string') {
        formData.append('text', input);
      } else if (input instanceof File) {
        formData.append('file', input);
      }

      const response = await axios.post('http://localhost:8000/extract', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setData(response.data.extracted); // Note: Backend returns { success: true, extracted: {...} }

      // Add to chats if it's a new extraction (simplified logic)
      const newChatId = Date.now().toString();
      setChats(prev => [{ id: newChatId, title: 'New Extraction ' + new Date().toLocaleTimeString() }, ...prev]);
      setActiveId(newChatId);

    } catch (err) {
      console.error(err);
      setError("Failed to extract data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileSelect = async (file, type) => {
    if (type === 'text') {
      try {
        const text = await file.text();
        handleExtract(text);
      } catch (e) {
        setError("Failed to read text file.");
      }
    } else {
      // Handle PDF/Doc/Audio directly
      handleExtract(file);
    }
  };

  const handleNewChat = () => {
    setData(null);
    setError(null);
    setActiveId(null);
    setShowInput(false);
  };

  const handleCreateProject = (projectData) => {
    const newProject = {
      id: Date.now().toString(),
      name: projectData.name,
      description: projectData.description
    };
    setProjects(prev => [...prev, newProject]);
    setActiveId(newProject.id);
  };

  const handleSelect = (id, type) => {
    setActiveId(id);
    // In a real app, you would load the chat/project data here
    console.log(`Selected ${type}: ${id}`);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* Sidebar - Hidden on mobile unless open */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-[260px] transition-transform duration-300 md:relative md:translate-x-0`}>
        <Sidebar
          chats={chats}
          projects={projects}
          onNewChat={handleNewChat}
          onNewProject={() => setIsProjectModalOpen(true)}
          activeId={activeId}
          onSelect={handleSelect}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden w-full">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-950/50 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-slate-400"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-1.5 rounded-lg">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-lg font-semibold tracking-tight">AI CRM Data Filler</h1>
            </div>
          </div>

          {data && (
            <Button onClick={() => setIsExportModalOpen(true)} variant="outline" size="sm" className="gap-2 border-white/20 hover:bg-white/10 text-slate-200">
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          )}
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth relative">
          <div className="max-w-6xl mx-auto space-y-8 pb-32">
            {!data && !isLoading && !showInput && (
              <UploadSelection
                onFileSelect={handleFileSelect}
                onTextSelect={() => setShowInput(true)}
              />
            )}

            {!data && !isLoading && showInput && (
              <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-900 mb-4">
                  <Bot className="h-8 w-8 text-slate-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">How can I help you today?</h2>
              </div>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-slate-400 animate-pulse">Extracting data from your file...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm text-center max-w-2xl mx-auto">
                {error}
              </div>
            )}

            <ErrorBoundary>
              <OutputDashboard data={data} />
            </ErrorBoundary>
          </div>
        </main>

        {/* Input Area - Only shown when showInput is true or data is present */}
        {(showInput || data) && (
          <div className="p-4 bg-slate-950 border-t border-white/10">
            <ErrorBoundary>
              <InputSection onExtract={handleExtract} isLoading={isLoading} />
            </ErrorBoundary>
          </div>
        )}
      </div>

      <MockExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        data={data}
      />

      <NewProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onCreate={handleCreateProject}
      />
    </div>
  );
}

export default App;
