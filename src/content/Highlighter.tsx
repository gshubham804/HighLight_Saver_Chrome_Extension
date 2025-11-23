import React, { useState, useEffect } from 'react';
import { saveHighlight } from '../utils/storage';

const Highlighter: React.FC = () => {
  const [selection, setSelection] = useState<{ text: string; top: number; left: number } | null>(null);

  useEffect(() => {
    const handleMouseUp = () => {
      const activeSelection = window.getSelection();
      if (!activeSelection || activeSelection.isCollapsed) {
        setSelection(null);
        return; 
      }

      const text = activeSelection.toString().trim();
      if (!text) {
        setSelection(null);
        return;
      }

      const range = activeSelection.getRangeAt(0);
      const rect = range.getBoundingClientRect();

      setSelection({
        text,
        top: rect.top + window.scrollY - 40, // Position above selection
        left: rect.left + window.scrollX,
      });
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const handleSave = async () => {
    if (selection) {
      await saveHighlight(selection.text);
      setSelection(null);
      // Optional: Show success feedback
      alert('Highlight saved!');
    }
  };

  if (!selection) return null;

  return (
    <div
      className="fixed z-50 bg-gray-900 text-white px-3 py-1.5 rounded shadow-lg cursor-pointer hover:bg-gray-800 transition-colors text-sm font-medium flex items-center gap-2"
      style={{
        top: selection.top,
        left: selection.left,
        position: 'absolute', // Since we are in shadow DOM, fixed might behave differently if not careful, but absolute relative to document body is what we calculated. Wait, if we are in a shadow host that is appended to body, absolute is fine.
        // Actually, rect.top is viewport relative. window.scrollY makes it document relative.
        // If we use 'fixed' position for the container, we don't need scrollY.
        // Let's use absolute and document coordinates.
      }}
      onMouseDown={(e) => e.preventDefault()} // Prevent losing selection
      onClick={handleSave}
    >
      <span>Save Highlight</span>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </div>
  );
};

export default Highlighter;
