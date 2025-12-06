import React from "react";
import { useEffect, useState, useRef } from "react";
import useDebouncedFlag from "../hooks/useDebouncedFlag";
import { PlusSquare, Trash2, Save, Edit3 } from "lucide-react";
import { motion } from "framer-motion";

export default function Editor({ data, updateData }) {
  const selectedFolder = data.folders.find(
    (f) => f.id === data.selected?.folderId
  );
  const selectedFile = selectedFolder?.files.find(
    (fi) => fi.id === data.selected?.fileId
  );

  const [title, setTitle] = useState(selectedFile?.title || "");
  const [content, setContent] = useState(selectedFile?.content || "");
  const [lastSavedContent, setLastSavedContent] = useState(
    selectedFile?.content || ""
  );
  const [lastSavedTitle, setLastSavedTitle] = useState(
    selectedFile?.title || ""
  );

  // typing detection
  const { flag: isTyping, setTrue, startReset } = useDebouncedFlag(1000);

  // sync when selection changes
  useEffect(() => {
    setTitle(selectedFile?.title || "");
    setContent(selectedFile?.content || "");
    setLastSavedContent(selectedFile?.content || "");
    setLastSavedTitle(selectedFile?.title || "");
  }, [data.selected?.fileId, data.selected?.folderId]);

  // create new file
  const createFile = () => {
    if (!selectedFolder) return alert("Select or create a folder first");
    const id = "file-" + Date.now();
    const file = { id, title: "Untitled", content: "", updatedAt: Date.now() };
    updateData((prev) => {
      const folders = prev.folders.map((f) =>
        f.id === selectedFolder.id ? { ...f, files: [file, ...f.files] } : f
      );
      return {
        ...prev,
        folders,
        selected: { folderId: selectedFolder.id, fileId: id },
      };
    });
  };

  const deleteFile = (fileId) => {
    if (!confirm("Delete this note?")) return;
    updateData((prev) => {
      const folders = prev.folders.map((f) =>
        f.id === selectedFolder.id
          ? { ...f, files: f.files.filter((x) => x.id !== fileId) }
          : f
      );
      let selected = prev.selected;
      if (selected?.fileId === fileId) {
        const folder = folders.find((f) => f.id === selectedFolder.id);
        selected = {
          folderId: folder?.id || null,
          fileId: folder?.files[0]?.id || null,
        };
      }
      return { ...prev, folders, selected };
    });
  };

  const saveFile = () => {
    if (!selectedFolder || !selectedFile) return;
    updateData((prev) => {
      const folders = prev.folders.map((f) => {
        if (f.id !== selectedFolder.id) return f;
        const files = f.files.map((fi) => {
          if (fi.id !== selectedFile.id) return fi;
          return {
            ...fi,
            title: title || "Untitled",
            content,
            updatedAt: Date.now(),
          };
        });
        return { ...f, files };
      });
      return { ...prev, folders };
    });
    setLastSavedContent(content);
    setLastSavedTitle(title);
  };

  // typing handler
  const onContentChange = (v) => {
    setContent(v);
    setTrue();
    startReset();
  };

  const onTitleChange = (v) => {
    setTitle(v);
    setTrue();
    startReset();
  };

  // Save button enable rules:
  // - Save is disabled while isTyping === true
  // - Save enabled when isTyping === false AND (content !== lastSavedContent || title !== lastSavedTitle)
  const unsaved =
    content !== (lastSavedContent || "") ||
    (title || "") !== (lastSavedTitle || "");
  const saveEnabled = !isTyping && unsaved && !!selectedFile;

  return (
    <main className="flex-1 p-6 overflow-auto bg-[#091522]">
      <div className="flex gap-6 h-full">
        {/* Left - files list */}
        <div className="w-80 border-r  dark:border-gray-800 pr-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-md text-white font-medium">Notes</div>
            <button
              onClick={createFile}
              className="p-1 text-yellow-200 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
              title="New note"
            >
              <PlusSquare size={18} />
            </button>
          </div>

          <div className="space-y-2 overflow-auto max-h-[70vh]">
            {(selectedFolder?.files || []).map((f) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() =>
                  updateData((prev) => ({
                    ...prev,
                    selected: { folderId: selectedFolder.id, fileId: f.id },
                  }))
                }
                className={`p-2 text-white rounded-md cursor-pointer flex items-start justify-between ${
                  data.selected?.fileId === f.id
                    ? "bg-gray-800 dark:bg-gray-800"
                    : "hover:bg-gray-50 dark:hover:bg-gray-900"
                }`}
              >
                <div>
                  <div className="text-md text-white font-medium">{f.title}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 truncate w-56">
                    {(f.content || "").slice(0, 80)}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="text-xs text-gray-400">
                    {new Date(f.updatedAt).toLocaleDateString()}
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateData((prev) => {
                          // quick rename inline
                          const name = prompt("Rename note", f.title);
                          if (name === null) return prev;
                          return {
                            ...prev,
                            folders: prev.folders.map((ff) =>
                              ff.id === selectedFolder.id
                                ? {
                                    ...ff,
                                    files: ff.files.map((fi) =>
                                      fi.id === f.id
                                        ? { ...fi, title: name }
                                        : fi
                                    ),
                                  }
                                : ff
                            ),
                          };
                        });
                      }}
                      className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <Edit3 size={14} />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteFile(f.id);
                      }}
                      className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            {(!selectedFolder || selectedFolder.files.length === 0) && (
              <div className="text-sm text-gray-500 p-3">
                No notes. Create one with the plus icon.
              </div>
            )}
          </div>
        </div>

        {/* Right - editor (big textarea occupying more than half width) */}
        <div className="flex-1 pl-6">
          {!selectedFolder && (
            <div className="text-center text-gray-500">
              Select a folder to begin
            </div>
          )}

          {selectedFolder && !selectedFile && (
            <div className="text-center text-gray-500">
              Select or create a note
            </div>
          )}

          {selectedFile && (
            <div className="flex flex-col h-[90vh]">
              <div className="flex items-center gap-3 mb-3">
                <input
                  value={title}
                  onChange={(e) => onTitleChange(e.target.value)}
                  className="flex-1 text-lg text-white font-semibold bg-transparent border-b border-transparent focus:border-b focus:border-gray-300 dark:focus:border-gray-700 outline-none p-1"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={saveFile}
                    disabled={!saveEnabled}
                    className={`flex items-center gap-2 px-3 py-1 rounded-md ${
                      saveEnabled
                        ? "bg-indigo-600 text-white hover:brightness-95"
                        : "bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400 cursor-not-allowed"
                    }`}
                    title={
                      saveEnabled
                        ? "Save changes"
                        : isTyping
                        ? "Save disabled while typing"
                        : "No changes to save"
                    }
                  >
                    <Save size={16} />
                    Save
                  </button>
                </div>
              </div>

              <textarea
                value={content}
                onChange={(e) => onContentChange(e.target.value)}
                className="flex-1 w-full p-4 resize-none rounded-md shadow-sm bg-white dark:bg-gray-900 border text-white border-gray-100 dark:border-gray-800 focus:outline-none"
                placeholder="Type your note here..."
              />

              <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                {isTyping
                  ? "Typing..."
                  : unsaved
                  ? "Stopped typing. Save is enabled."
                  : "All changes saved."}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
