
import React, { useState } from 'react';
import ai from '../services/geminiService';
import SearchIcon from './icons/SearchIcon';

interface SearchSource {
    web: {
        uri: string;
        title: string;
    };
}

interface DaxPloreViewProps {
  themeClasses: { card: string; accent: string; button: string; };
}

const DaxPloreView: React.FC<DaxPloreViewProps> = ({ themeClasses }) => {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [resultText, setResultText] = useState<string | null>(null);
    const [sources, setSources] = useState<SearchSource[]>([]);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setResultText(null);
        setSources([]);
        setError(null);

        try {
            const stream = await ai.models.generateContentStream({
                model: "gemini-2.5-flash",
                contents: query,
                config: {
                    tools: [{ googleSearch: {} }],
                },
            });

            let streamStarted = false;
            for await (const chunk of stream) {
                if (!streamStarted) {
                    streamStarted = true;
                    setIsLoading(false);
                }
                
                const chunkText = chunk.text;
                if (chunkText) {
                    setResultText(prev => (prev || '') + chunkText);
                }

                const groundingChunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
                if (groundingChunks) {
                    const webSources = groundingChunks.filter((c: any) => c.web);
                    if (webSources.length > 0) {
                        setSources(prevSources => {
                            const existingUris = new Set(prevSources.map(s => s.web.uri));
                            const newSources = webSources.filter((source: SearchSource) => !existingUris.has(source.web.uri));
                            if (newSources.length > 0) {
                              return [...prevSources, ...newSources];
                            }
                            return prevSources;
                        });
                    }
                }
            }
            
            if (!streamStarted) {
                setIsLoading(false);
            }
            
        } catch (err) {
            console.error("DaxPlore search failed:", err);
            setError("Sorry, I couldn't fetch an answer. Please try again.");
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full overflow-hidden p-4 md:p-6">
            <div className="mb-6 p-1 rounded-3xl ios-animated-bg max-w-2xl mx-auto w-full">
                <div className="bg-black/70 backdrop-blur-sm rounded-2xl py-8 px-4 text-center">
                    <h1 className="text-7xl md:text-8xl font-extrabold animated-text-gradient tracking-tighter">DaxPlore</h1>
                    <p className="text-gray-300 font-semibold mt-2">Your intelligent search engine.</p>
                </div>
            </div>
            
            <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-2xl mx-auto w-full mb-6">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search with the power of AI..."
                    disabled={isLoading}
                    className="flex-grow bg-black/20 text-white placeholder-gray-400 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-white/50 font-bold transition-shadow border border-white/10 disabled:cursor-not-allowed"
                />
                <button
                    type="submit"
                    disabled={isLoading || !query.trim()}
                    className={`w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 transform
                    ${(isLoading || !query.trim()) ? 'bg-gray-600 cursor-not-allowed' : `${themeClasses.button} hover:scale-110`}
                    `}
                >
                    <SearchIcon className="w-6 h-6" />
                </button>
            </form>

            <div className="flex-grow overflow-y-auto max-w-2xl mx-auto w-full pb-6">
                {isLoading && (
                    <div className="text-center p-8 flex justify-center items-center">
                         <div className="flex items-center space-x-2">
                          <span className="h-3 w-3 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                          <span className="h-3 w-3 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                          <span className="h-3 w-3 bg-gray-400 rounded-full animate-bounce"></span>
                      </div>
                    </div>
                )}
                {error && (
                    <div className={`p-4 rounded-lg text-center ${themeClasses.card} border border-red-500/50`}>
                        <p className="font-bold text-red-400">{error}</p>
                    </div>
                )}
                {resultText && (
                    <div className={`${themeClasses.card} p-6 rounded-2xl animate-fade-in`}>
                        <p className="font-bold whitespace-pre-wrap">{resultText}</p>
                        {sources.length > 0 && (
                            <div className="mt-6 pt-4 border-t border-white/10">
                                <h3 className={`text-lg font-bold mb-3 ${themeClasses.accent}`}>Sources</h3>
                                <ul className="space-y-2">
                                    {sources.map((source, index) => (
                                        <li key={index} className="truncate">
                                            <a 
                                                href={source.web.uri} 
                                                target="_blank" 
                                                rel="noopener noreferrer" 
                                                className="text-blue-400 hover:text-blue-300 hover:underline text-sm font-semibold transition-colors"
                                            >
                                                {source.web.title || source.web.uri}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
                {!isLoading && !resultText && !error && (
                    <div className="text-center text-gray-400 pt-16">
                        <p>Ask anything. Get intelligent answers from the web.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DaxPloreView;