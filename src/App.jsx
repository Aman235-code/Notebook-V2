import React from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Editor from "./components/Editor";
import { loadData, saveData, defaultData } from "./api/storage";
import { useEffect, useState } from "react";

export default function App() {
  const [data, setData] = useState(() => loadData() || defaultData());
  const [themeDark, setThemeDark] = useState(true);

  useEffect(() => {
    // persist to localStorage whenever data changes
    saveData(data);
  }, [data]);

  useEffect(() => {
    // theme toggle class on body
    if (themeDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [themeDark]);

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveData(next);
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header themeDark={themeDark} setThemeDark={setThemeDark} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar data={data} updateData={updateData} />
        <Editor data={data} updateData={updateData} />
      </div>
    </div>
  );
}
