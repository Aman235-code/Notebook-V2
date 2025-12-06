/* eslint-disable no-unused-vars */
import React from "react";
import { Trash2, Edit, Folder, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FolderItem({ folder, data, updateData }) {
  const selected = data.selected?.folderId === folder.id;

  const selectFolder = () => {
    updateData((prev) => ({
      ...prev,
      selected: { folderId: folder.id, fileId: folder.files[0]?.id || null },
    }));
  };

  const rename = () => {
    const name = prompt("Folder name", folder.name);
    if (name === null) return;
    updateData((prev) => ({
      ...prev,
      folders: prev.folders.map((f) =>
        f.id === folder.id ? { ...f, name } : f
      ),
    }));
  };

  const del = () => {
    if (!confirm("Delete folder and its files?")) return;
    updateData((prev) => {
      const folders = prev.folders.filter((f) => f.id !== folder.id);
      let selected = prev.selected;
      if (selected?.folderId === folder.id)
        selected = {
          folderId: folders[0]?.id || null,
          fileId: folders[0]?.files[0]?.id || null,
        };
      return { ...prev, folders, selected };
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center justify-between p-2 rounded-md cursor-pointer ${
        selected
          ? "bg-gray-100 dark:bg-gray-600"
          : "hover:bg-gray-50 dark:hover:bg-gray-900"
      }`}
      onClick={selectFolder}
    >
      <div className="flex items-center gap-2">
        <Folder size={18} />
        <div>
          <div className="text-sm font-medium">{folder.name}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {folder.files.length} notes
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            rename();
          }}
          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Edit size={16} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            del();
          }}
          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
}
