import React, { useRef } from 'react';
import { FileText, FileAudio, FileType, UploadCloud } from 'lucide-react';
import { Card } from './ui/card';

const UploadSelection = ({ onFileSelect, onTextSelect }) => {
    const pdfInputRef = useRef(null);
    const audioInputRef = useRef(null);

    const handleFileChange = (e, type) => {
        const file = e.target.files?.[0];
        if (file) {
            onFileSelect(file, type);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto mt-8 px-4">
            <div className="text-center mb-12 space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-slate-900 shadow-2xl shadow-blue-900/20 mb-4 ring-1 ring-white/10">
                    <UploadCloud className="h-10 w-10 text-blue-400" />
                </div>
                <h2 className="text-4xl font-bold text-white tracking-tight">Start Extraction</h2>
                <p className="text-slate-400 max-w-lg mx-auto text-lg">
                    Choose a file format to extract structured CRM data from your sales meetings.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* PDF Upload */}
                <Card
                    className="group relative flex flex-col items-center justify-center p-8 bg-slate-900/50 border-slate-800 hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-300 cursor-pointer border-dashed border-2 h-64"
                    onClick={() => pdfInputRef.current?.click()}
                >
                    <div className="h-16 w-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <FileText className="h-8 w-8 text-red-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2 group-hover:text-red-400 transition-colors">Upload PDF</h3>
                    <p className="text-sm text-slate-500 text-center">
                        Meeting minutes or reports
                    </p>
                    <input
                        type="file"
                        ref={pdfInputRef}
                        className="hidden"
                        accept=".pdf"
                        onChange={(e) => handleFileChange(e, 'pdf')}
                    />
                </Card>

                {/* Text / Chat Option */}
                <Card
                    className="group relative flex flex-col items-center justify-center p-8 bg-slate-900/50 border-slate-800 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300 cursor-pointer border-dashed border-2 h-64"
                    onClick={onTextSelect}
                >
                    <div className="h-16 w-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <FileType className="h-8 w-8 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2 group-hover:text-blue-400 transition-colors">Enter Text</h3>
                    <p className="text-sm text-slate-500 text-center">
                        Type or paste your notes directly
                    </p>
                </Card>

                {/* Audio Upload */}
                <Card
                    className="group relative flex flex-col items-center justify-center p-8 bg-slate-900/50 border-slate-800 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all duration-300 cursor-pointer border-dashed border-2 h-64"
                    onClick={() => audioInputRef.current?.click()}
                >
                    <div className="h-16 w-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <FileAudio className="h-8 w-8 text-purple-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2 group-hover:text-purple-400 transition-colors">Upload Audio</h3>
                    <p className="text-sm text-slate-500 text-center">
                        Audio recordings (MP3, WAV)
                    </p>
                    <input
                        type="file"
                        ref={audioInputRef}
                        className="hidden"
                        accept="audio/*"
                        onChange={(e) => handleFileChange(e, 'audio')}
                    />
                </Card>
            </div>
        </div>
    );
};

export default UploadSelection;
