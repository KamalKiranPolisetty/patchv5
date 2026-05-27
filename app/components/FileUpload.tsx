"use client";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

interface UploadedFile {
  docId: string;
  fileName: string;
  extractionStatus: "Success" | "Failed";
}

interface FileUploadProps {
  tile: string | null;
  onUpload: (docId: string, fileName: string) => void;
}

export default function FileUpload({ tile, onUpload }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      if (tile) form.append("associatedTile", tile);
      const res = await fetch("/api/documents", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Upload failed");
        return;
      }
      if (data.extractionStatus === "Failed") {
        toast.error("Document uploaded, but text extraction failed.");
      } else {
        toast.success(`${file.name} uploaded successfully`);
      }
      setFiles((prev) => [...prev, { docId: data.docId, fileName: data.fileName, extractionStatus: data.extractionStatus }]);
      onUpload(data.docId, data.fileName);
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2" data-testid="file-upload-section">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="text-sm text-blue-600 hover:text-blue-700 border border-blue-300 rounded-lg px-3 py-1.5 hover:bg-blue-50 transition disabled:opacity-50"
          data-testid="file-upload-btn"
        >
          {uploading ? "Uploading…" : "📎 Attach Document"}
        </button>
        <span className="text-xs text-slate-400">PDF, DOC, DOCX</span>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleChange}
          className="hidden"
          data-testid="file-upload-input"
        />
      </div>
      {files.length > 0 && (
        <ul className="flex flex-col gap-1" data-testid="uploaded-files-list">
          {files.map((f) => (
            <li key={f.docId} className="text-xs text-slate-600 flex items-center gap-1" data-testid="uploaded-file-item">
              <span>{f.extractionStatus === "Success" ? "✅" : "⚠️"}</span>
              <span>{f.fileName}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
