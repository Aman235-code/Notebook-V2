/* eslint-disable no-unused-vars */
import React from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

export default function Header({ themeDark, setThemeDark }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`h-14 flex items-center px-4 border-b 
        ${themeDark ? "bg-gray-700 border-gray-700" : "bg-gray-600 border-gray-500"}
      `}
    >
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <div className="text-lg font-semibold text-white">
          Quick Notes
        </div>

        <div className="text-sm text-gray-300">
          simple, fast, local
        </div>
      </div>

      {/* RIGHT */}
      <div className="ml-auto flex items-center gap-3">

        {/* THEME TOGGLE */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setThemeDark(!themeDark)}
          className="p-2 rounded-md text-white hover:bg-gray-700"
          title="Toggle theme"
        >
          {themeDark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.button>
      </div>
    </motion.header>
  );
}
