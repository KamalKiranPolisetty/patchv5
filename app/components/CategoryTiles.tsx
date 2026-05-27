"use client";

const TILES = [
  { id: "VDI", label: "VDI", icon: "🖥️", description: "Virtual Desktop Issues" },
  { id: "Printer", label: "Printer", icon: "🖨️", description: "Printing Problems" },
  { id: "Scanner", label: "Scanner", icon: "🔍", description: "Scanner Troubleshooting" },
] as const;

interface CategoryTilesProps {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export default function CategoryTiles({ selected, onSelect }: CategoryTilesProps) {
  return (
    <div className="flex flex-col gap-3" data-testid="category-tiles">
      <p className="text-sm font-medium text-slate-500">Optional: Select a category</p>
      <div className="grid grid-cols-3 gap-3">
        {TILES.map((tile) => (
          <button
            key={tile.id}
            onClick={() => onSelect(selected === tile.id ? null : tile.id)}
            className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition cursor-pointer
              ${selected === tile.id
                ? "border-blue-500 bg-blue-50 shadow-md"
                : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
              }`}
            data-testid={`category-tile-${tile.id.toLowerCase()}`}
          >
            <span className="text-2xl">{tile.icon}</span>
            <span className="text-sm font-semibold text-slate-800">{tile.label}</span>
            <span className="text-xs text-slate-500 text-center">{tile.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
