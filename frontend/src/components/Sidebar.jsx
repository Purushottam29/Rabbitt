import React from 'react';
import {
    MessageSquarePlus,
    Search,
    Library,
    FolderPlus,
    MessageSquare,
    MoreHorizontal,
    Settings,
    LogOut,
    ChevronDown,
    Briefcase,
    User
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';

const Sidebar = ({
    className,
    chats = [],
    projects = [],
    onNewChat,
    onNewProject,
    activeId,
    onSelect
}) => {
    return (
        <div className={cn("flex flex-col h-screen w-[260px] bg-black text-gray-100 border-r border-white/10", className)}>
            {/* Header / New Chat */}
            <div className="p-3">
                <Button
                    onClick={onNewChat}
                    variant="ghost"
                    className="w-full justify-start gap-2 hover:bg-white/10 text-white border border-white/20 h-10 px-3"
                >
                    <MessageSquarePlus className="h-4 w-4" />
                    <span className="text-sm font-medium">New chat</span>
                    <span className="ml-auto text-xs text-gray-400">Ctrl+N</span>
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6 custom-scrollbar">
                {/* Navigation */}
                <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start gap-2 text-gray-300 hover:bg-white/10 hover:text-white h-9 px-2">
                        <Search className="h-4 w-4" />
                        <span className="text-sm">Search chats</span>
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2 text-gray-300 hover:bg-white/10 hover:text-white h-9 px-2">
                        <Library className="h-4 w-4" />
                        <span className="text-sm">Library</span>
                    </Button>
                </div>

                {/* Projects Section */}
                <div className="space-y-1">
                    <div className="px-2 text-xs font-semibold text-gray-500 mb-2">Projects</div>
                    <Button
                        onClick={onNewProject}
                        variant="ghost"
                        className="w-full justify-start gap-2 text-gray-300 hover:bg-white/10 hover:text-white h-9 px-2"
                    >
                        <FolderPlus className="h-4 w-4" />
                        <span className="text-sm">New project</span>
                    </Button>

                    {projects.map((project) => (
                        <Button
                            key={project.id}
                            onClick={() => onSelect(project.id, 'project')}
                            variant="ghost"
                            className={cn(
                                "w-full justify-start gap-2 h-9 px-2",
                                activeId === project.id ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
                            )}
                        >
                            <Briefcase className="h-4 w-4" />
                            <span className="text-sm truncate">{project.name}</span>
                        </Button>
                    ))}
                </div>

                {/* Recent Chats Section */}
                <div className="space-y-1">
                    <div className="px-2 text-xs font-semibold text-gray-500 mb-2">Your chats</div>
                    {chats.map((chat) => (
                        <Button
                            key={chat.id}
                            onClick={() => onSelect(chat.id, 'chat')}
                            variant="ghost"
                            className={cn(
                                "w-full justify-start gap-2 h-9 px-2 group relative",
                                activeId === chat.id ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
                            )}
                        >
                            <span className="text-sm truncate flex-1 text-left">{chat.title}</span>
                            <MoreHorizontal className="h-4 w-4 opacity-0 group-hover:opacity-100 text-gray-400" />
                        </Button>
                    ))}
                </div>
            </div>

            {/* User Profile */}
            <div className="p-3 border-t border-white/10">
                <Button variant="ghost" className="w-full justify-start gap-2 hover:bg-white/10 text-white h-12 px-2">
                    <div className="h-8 w-8 rounded bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold">
                        AK
                    </div>
                    <div className="flex flex-col items-start text-left">
                        <span className="text-sm font-medium">Ankit Kumar</span>
                        <span className="text-xs text-gray-400">Free Plan</span>
                    </div>
                    <Settings className="h-4 w-4 ml-auto text-gray-400" />
                </Button>
            </div>
        </div>
    );
};

export default Sidebar;
