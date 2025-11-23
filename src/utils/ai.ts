import OpenAI from 'openai';

export const summarizeText = async (text: string): Promise<string> => {
    const apiKey = import.meta.env.VITE_PUBLIC_API_KEY;

    if (!apiKey) {
        throw new Error('API Key is missing');
    }

    const client = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true // Required for client-side usage
    });

    try {
        // Using 'any' to bypass type checking for experimental/non-standard method
        const response = await (client as any).responses.create({
    model: "gpt-4.1-mini",
    input: [
        {
            role: "user",
            content: `Summarize the following text in one or two sentences:\n\n${text}`,
        },
    ],
});


        return response.output_text || 'No summary available.';
    } catch (error) {
        console.error('Error summarizing text:', error);
        throw error;
    }
};
