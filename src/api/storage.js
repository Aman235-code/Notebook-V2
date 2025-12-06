import React from "react";

/**
 * localStorage schema:
 * key: "quick-notes-data"
 * value: {
 *   folders: [
 *     {
 *       id: "folder-uuid",
 *       name: "Folder name",
 *       files: [
 *         { id: "file-uuid", title: "Note title", content: "...", updatedAt: 123456789 }
 *       ]
 *     }
 *   ],
 *   selected: { folderId, fileId } // optional
 * }
 */

const STORAGE_KEY = "quick-notes-data";

export const loadData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error("loadData error", e);
    return null;
  }
};

export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("saveData error", e);
  }
};

export const defaultData = () => ({
  folders: [
    {
      id: "folder-default",
      name: "Personal",
      files: [
        {
          id: "file-welcome",
          title: "Welcome",
          content: "This is your Quick Notes app. Create folders and notes.",
          updatedAt: Date.now(),
        },
      ],
    },
  ],
  selected: { folderId: "folder-default", fileId: "file-welcome" },
});
