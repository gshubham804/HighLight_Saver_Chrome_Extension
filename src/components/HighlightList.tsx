import React, { useEffect, useState } from 'react';
import { getHighlights, deleteHighlight } from '../utils/storage';
import type { Highlight } from '../utils/storage';
import HighlightItem from './HighlightItem';

const HighlightList: React.FC = () => {
  const [highlights, setHighlights] = useState<Highlight[]>([]);

  useEffect(() => {
    loadHighlights();
  }, []);

  const loadHighlights = async () => {
    const data = await getHighlights();
    // Sort by newest first
    setHighlights(data.sort((a, b) => b.createdAt - a.createdAt));
  };

  const handleDelete = async (id: string) => {
    await deleteHighlight(id);
    await loadHighlights();
  };

  if (highlights.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-2 opacity-50">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
        <p>No highlights yet.</p>
        <p className="text-xs mt-1">Select text on any page to save.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-4 pb-20">
      {highlights.map((highlight) => (
        <HighlightItem 
          key={highlight.id} 
          highlight={highlight} 
          onDelete={handleDelete} 
          onUpdate={loadHighlights}
        />
      ))}
    </div>
  );
};

export default HighlightList;
