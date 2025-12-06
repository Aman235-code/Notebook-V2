import React from "react";
import FolderItem from "./FolderItem";
import { Plus } from "lucide-react";

export default function Sidebar({ data, updateData }) {
  const addFolder = () => {
    const id = "folder-" + Date.now();
    const newFolder = { id, name: "New Folder", files: [] };
    updateData((prev) => {
      const next = {
        ...prev,
        folders: [newFolder, ...prev.folders],
        selected: { folderId: id, fileId: null },
      };
      return next;
    });
  };

  return (
    <aside className="w-72 border-r bg-[#292848] flex flex-col">
      <div className="px-4 py-3 flex items-center justify-between border-b dark:border-gray-800">
        <div className="text-md text-white font-medium">Folders</div>
        <button
          onClick={addFolder}
          className="p-1 text-amber-300 rounded-md hover:bg-gray-600"
          title="Create folder"
        >
          <Plus size={18} />
        </button>
      </div>

      <div className="overflow-auto text-white p-2 space-y-2">
        {data.folders.map((f) => (
          <FolderItem
            key={f.id}
            folder={f}
            data={data}
            updateData={updateData}
          />
        ))}
        {data.folders.length === 0 && (
          <div className="text-sm text-white p-3">
            No folders. Create one to start.
          </div>
        )}
      </div>
    </aside>
  );
}
