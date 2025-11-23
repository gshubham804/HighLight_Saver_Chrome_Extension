import React, { useState } from 'react';
import type { Highlight } from '../utils/storage';
import { updateHighlight } from '../utils/storage';
import { summarizeText } from '../utils/ai';

interface HighlightItemProps {
  highlight: Highlight;
  onDelete: (id: string) => void;
  onUpdate: () => void;
}

const HighlightItem: React.FC<HighlightItemProps> = ({ highlight, onDelete, onUpdate }) => {
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = async () => {
    setIsSummarizing(true);
    setError(null);
    try {
      const summary = await summarizeText(highlight.text);
      await updateHighlight(highlight.id, { summary });
      onUpdate();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to summarize';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start gap-2">
        <blockquote className="text-gray-800 text-sm border-l-2 border-blue-500 pl-2 italic line-clamp-3">
          "{highlight.text}"
        </blockquote>
        <button
          onClick={() => onDelete(highlight.id)}
          className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
          title="Delete highlight"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
        </button>
      </div>
      
      {highlight.summary && (
        <div className="mt-2 bg-blue-50 p-2 rounded text-xs text-gray-700">
          <span className="font-semibold text-blue-700">AI Summary:</span> {highlight.summary}
        </div>
      )}

      {error && <div className="mt-1 text-xs text-red-500">{error}</div>}

      <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
        <div className="flex gap-2 items-center">
           <a href={highlight.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 truncate max-w-[120px]">
            {highlight.title || highlight.url}
          </a>
          {!highlight.summary && (
            <button 
              onClick={handleSummarize} 
              disabled={isSummarizing}
              className="text-blue-500 hover:text-blue-700 disabled:opacity-50 flex items-center gap-1"
            >
              {isSummarizing ? (
                <span>Summarizing...</span>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                    <path d="M15.5 2A1.5 1.5 0 0 0 14 3.5v8a1.5 1.5 0 0 0 1.5 1.5h3.5a.5.5 0 0 0 .5-.5v-9a1.5 1.5 0 0 0-1.5-1.5H15.5Z" />
                    <path d="M9.488 5.488A3 3 0 0 0 11 8v2.126c0 .553.447 1.002 1 .994.549-.008.992-.456.992-1.01V8a3 3 0 0 0-3-3H7.874c-.553 0-1.002.447-.994 1 .008.549.456.992 1.01.992h1.6Z" />
                    <path d="M5 11a3 3 0 0 0-3 3v2.126c0 .553.447 1.002 1 .994.549-.008.992-.456.992-1.01V14a3 3 0 0 0 3-3h2.126c.553 0 1.002-.447.994-1-.008-.549-.456-.992-1.01-.992H5Z" />
                  </svg>
                  Summarize
                </>
              )}
            </button>
          )}
        </div>
        <span>{new Date(highlight.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default HighlightItem;
