import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Plus, Mic, Send, Paperclip, X } from 'lucide-react';

const InputSection = ({ onExtract, isLoading }) => {
    const [input, setInput] = useState('');
    const [files, setFiles] = useState([]);
    const fileInputRef = useRef(null);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const handleSubmit = () => {
        if (!input.trim() && files.length === 0) return;
        onExtract(input);
        setInput('');
        setFiles([]);
    };

    const handleFileSelect = (e) => {
        if (e.target.files) {
            setFiles(prev => [...prev, ...Array.from(e.target.files)]);
        }
    };

    const removeFile = (index) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            {/* File Previews */}
            {files.length > 0 && (
                <div className="flex gap-2 mb-2 overflow-x-auto px-4">
                    {files.map((file, i) => (
                        <div key={i} className="relative group flex-shrink-0">
                            <div className="h-16 w-16 bg-slate-800 rounded-lg border border-slate-700 flex items-center justify-center overflow-hidden">
                                {file.type.startsWith('image/') ? (
                                    <img src={URL.createObjectURL(file)} alt="preview" className="h-full w-full object-cover" />
                                ) : (
                                    <Paperclip className="h-6 w-6 text-slate-400" />
                                )}
                            </div>
                            <button
                                onClick={() => removeFile(i)}
                                className="absolute -top-1 -right-1 bg-slate-900 rounded-full p-0.5 border border-slate-700 text-slate-400 hover:text-white"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="relative flex items-end gap-2 bg-[#2F2F2F] p-2 rounded-3xl border border-transparent focus-within:border-slate-600 transition-colors">
                <input
                    type="file"
                    multiple
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept="image/*,audio/*,.pdf,.doc,.docx,.txt"
                />

                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-10 w-10 text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <Plus className="h-5 w-5" />
                </Button>

                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask anything"
                    className="flex-1 bg-transparent border-0 focus:ring-0 text-slate-100 placeholder:text-slate-400 resize-none py-3 max-h-32 min-h-[44px] focus:outline-none"
                    rows={1}
                    style={{ height: 'auto', minHeight: '44px' }}
                    onInput={(e) => {
                        e.target.style.height = 'auto';
                        e.target.style.height = e.target.scrollHeight + 'px';
                    }}
                />

                <div className="flex items-center gap-1 pb-1">
                    {!input.trim() && files.length === 0 ? (
                        <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 text-slate-400 hover:text-white hover:bg-slate-800">
                            <Mic className="h-5 w-5" />
                        </Button>
                    ) : (
                        <Button
                            onClick={handleSubmit}
                            disabled={isLoading}
                            size="icon"
                            className="rounded-full h-10 w-10 bg-white text-black hover:bg-slate-200 transition-all"
                        >
                            <Send className="h-5 w-5" />
                        </Button>
                    )}
                </div>
            </div>
            <div className="text-center mt-2">
                <p className="text-xs text-slate-500">
                    AI can make mistakes. Check important info.
                </p>
            </div>
        </div>
    );
};

export default InputSection;
