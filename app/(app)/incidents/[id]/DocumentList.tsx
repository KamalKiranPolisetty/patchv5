interface Doc {
  _id: string;
  fileName: string;
  extractionStatus: string;
  uploadTimestamp: string;
}

interface DocumentListProps {
  documents: Doc[];
}

export default function DocumentList({ documents }: DocumentListProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5" data-testid="document-list">
      <h2 className="text-base font-semibold text-slate-800 mb-4" data-testid="documents-heading">
        Attached Documents ({documents.length})
      </h2>
      {documents.length === 0 ? (
        <p className="text-sm text-slate-400" data-testid="documents-empty">No documents attached.</p>
      ) : (
        <ul className="flex flex-col gap-2" data-testid="documents-items">
          {documents.map((doc) => (
            <li key={doc._id} className="flex items-center gap-2 text-sm" data-testid="document-item">
              <span>{doc.extractionStatus === "Success" ? "✅" : "⚠️"}</span>
              <span className="text-slate-800 font-medium">{doc.fileName}</span>
              <span className="text-slate-400 text-xs">
                {new Date(doc.uploadTimestamp).toLocaleDateString()}
              </span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded ${doc.extractionStatus === "Success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                data-testid="document-extraction-status"
              >
                {doc.extractionStatus}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
