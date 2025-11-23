export interface Highlight {
    id: string;
    text: string;
    url: string;
    title: string;
    createdAt: number;
    summary?: string;
}

export const saveHighlight = async (text: string): Promise<Highlight> => {
    const highlight: Highlight = {
        id: crypto.randomUUID(),
        text,
        url: window.location.href,
        title: document.title,
        createdAt: Date.now(),
    };

    const result = await chrome.storage.local.get('highlights');
    const highlights: Highlight[] = (result.highlights as Highlight[]) || [];
    highlights.push(highlight);
    await chrome.storage.local.set({ highlights });
    return highlight;
};

export const getHighlights = async (): Promise<Highlight[]> => {
    const result = await chrome.storage.local.get('highlights');
    return (result.highlights as Highlight[]) || [];
};

export const updateHighlight = async (id: string, updates: Partial<Highlight>): Promise<void> => {
    const result = await chrome.storage.local.get('highlights');
    const highlights: Highlight[] = (result.highlights as Highlight[]) || [];
    const index = highlights.findIndex((h) => h.id === id);

    if (index !== -1) {
        highlights[index] = { ...highlights[index], ...updates };
        await chrome.storage.local.set({ highlights });
    }
};

export const deleteHighlight = async (id: string): Promise<void> => {
    const result = await chrome.storage.local.get('highlights');
    const highlights: Highlight[] = (result.highlights as Highlight[]) || [];
    const newHighlights = highlights.filter((h: Highlight) => h.id !== id);
    await chrome.storage.local.set({ highlights: newHighlights });
};
