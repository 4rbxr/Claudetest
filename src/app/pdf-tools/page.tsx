"use client";

import { useState, useCallback } from "react";
import {
  FileText,
  Merge,
  Scissors,
  Minimize2,
  FileOutput,
  FileSearch,
  Lock,
  Image,
  Upload,
  CheckCircle,
  ArrowRight,
  Loader2,
  X,
  File,
} from "lucide-react";

const tools = [
  {
    id: "merge",
    icon: Merge,
    label: "Merge PDF",
    desc: "Combine multiple PDFs into one document",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "split",
    icon: Scissors,
    label: "Split PDF",
    desc: "Extract pages or split into separate files",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    id: "compress",
    icon: Minimize2,
    label: "Compress PDF",
    desc: "Reduce file size while keeping quality",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: "to-word",
    icon: FileOutput,
    label: "PDF to Word",
    desc: "Convert PDF to editable Word documents",
    color: "from-violet-500 to-violet-600",
  },
  {
    id: "to-image",
    icon: Image,
    label: "PDF to Image",
    desc: "Convert PDF pages to PNG or JPG images",
    color: "from-rose-500 to-rose-600",
  },
  {
    id: "extract",
    icon: FileSearch,
    label: "Extract Text",
    desc: "AI-powered text extraction with OCR",
    color: "from-amber-500 to-amber-600",
  },
  {
    id: "protect",
    icon: Lock,
    label: "Protect PDF",
    desc: "Add password protection and permissions",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    id: "to-pdf",
    icon: FileText,
    label: "Word to PDF",
    desc: "Convert Word, Excel, PPT to PDF",
    color: "from-teal-500 to-teal-600",
  },
];

interface FileItem {
  name: string;
  size: string;
}

export default function PdfToolsPage() {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const newFiles: FileItem[] = [];
      for (let i = 0; i < e.dataTransfer.files.length; i++) {
        const f = e.dataTransfer.files[i];
        newFiles.push({
          name: f.name,
          size: `${(f.size / 1024).toFixed(1)} KB`,
        });
      }
      setFiles((prev) => [...prev, ...newFiles]);
    },
    []
  );

  const addDemoFile = () => {
    setFiles((prev) => [
      ...prev,
      {
        name: `document-${prev.length + 1}.pdf`,
        size: `${(Math.random() * 5000 + 100).toFixed(0)} KB`,
      },
    ]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleProcess = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 2000));
    setProcessing(false);
    setDone(true);
  };

  const reset = () => {
    setActiveTool(null);
    setFiles([]);
    setDone(false);
    setProcessing(false);
  };

  const selectedTool = tools.find((t) => t.id === activeTool);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">PDF Tools</h1>
          </div>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Complete PDF toolkit — merge, split, compress, convert, and more.
            Enterprise-grade processing with AI-powered text extraction.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!activeTool ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className="group text-left p-6 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-600 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4`}
                >
                  <tool.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1">{tool.label}</h3>
                <p className="text-sm text-zinc-500">{tool.desc}</p>
                <div className="mt-3 flex items-center gap-1 text-xs text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  Select tool <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            <button
              onClick={reset}
              className="mb-6 flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              &larr; Back to all tools
            </button>

            <div className="flex items-center gap-3 mb-8">
              {selectedTool && (
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${selectedTool.color} flex items-center justify-center`}
                >
                  <selectedTool.icon className="w-5 h-5 text-white" />
                </div>
              )}
              <div>
                <h2 className="text-xl font-bold">{selectedTool?.label}</h2>
                <p className="text-sm text-zinc-500">{selectedTool?.desc}</p>
              </div>
            </div>

            {!done ? (
              <div>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  onClick={addDemoFile}
                  className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
                    dragActive
                      ? "border-blue-500 bg-blue-500/5"
                      : "border-zinc-700 hover:border-zinc-500 bg-zinc-900/30"
                  }`}
                >
                  <Upload className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                  <p className="text-zinc-400 mb-1">
                    Drag & drop PDF files here, or click to browse
                  </p>
                  <p className="text-xs text-zinc-600">
                    Max 100MB per file. Click to add a demo file.
                  </p>
                </div>

                {files.length > 0 && (
                  <div className="mt-6 space-y-2">
                    {files.map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800"
                      >
                        <div className="flex items-center gap-3">
                          <File className="w-5 h-5 text-blue-400" />
                          <div>
                            <p className="text-sm font-medium">{f.name}</p>
                            <p className="text-xs text-zinc-600">{f.size}</p>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(i);
                          }}
                          className="text-zinc-600 hover:text-red-400 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}

                    <button
                      onClick={handleProcess}
                      disabled={processing}
                      className="w-full mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium hover:from-blue-500 hover:to-cyan-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {processing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          {selectedTool?.label}
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Processing Complete!</h3>
                <p className="text-zinc-400 mb-6">
                  Your files have been processed successfully.
                </p>
                <div className="flex justify-center gap-3">
                  <button className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 transition-colors">
                    Download Result
                  </button>
                  <button
                    onClick={reset}
                    className="px-6 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition-colors"
                  >
                    Process More Files
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
