
import React, { useState, useCallback, useEffect } from 'react';
import { generateTripPlan } from '../services/geminiService';
import { SparklesIcon } from '../components/Icons';

interface PlannerViewProps {
  initialPrompt: string;
  onPromptHandled: () => void;
}

const PlannerView: React.FC<PlannerViewProps> = ({ initialPrompt, onPromptHandled }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
      onPromptHandled(); // Clear the initial prompt in the parent
    }
  }, [initialPrompt, onPromptHandled]);

  const handleGeneratePlan = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a query to generate a plan.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResponse('');
    try {
      const result = await generateTripPlan(prompt);
      setResponse(result);
    } catch (err) {
      setError('Failed to generate plan. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
  }
  
  const suggestions = [
      "5-day family itinerary",
      "Solo traveler budget spots",
      "Top 3 snorkeling beaches",
      "7-day romantic honeymoon"
  ];

  return (
    <section className="max-w-4xl mx-auto">
      <div className="text-left mb-8">
        <h2 className="text-3xl font-bold text-cyan-300">AI Trip Planner</h2>
        <p className="mt-2 text-slate-400">Describe your ideal trip, and our AI will craft a personalized itinerary for you!</p>
      </div>

      <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-6 shadow-md">
        <div className="mb-4">
            <h3 className="font-semibold text-sky-400 mb-2 text-sm">Need ideas? Try one of these:</h3>
            <div className="flex flex-wrap gap-2">
                {suggestions.map(s => (
                    <button key={s} onClick={() => handleSuggestionClick(s)} className="bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs sm:text-sm px-3 py-1.5 rounded-full transition-colors">
                        {s}
                    </button>
                ))}
            </div>
        </div>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'Plan a 3-day trip to Havelock Island for adventure lovers.'"
          className="w-full h-28 p-3 bg-slate-900/70 border border-slate-600 rounded-md text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
          disabled={isLoading}
        />
        <button
          onClick={handleGeneratePlan}
          disabled={isLoading || !prompt.trim()}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              Generate My Plan
            </>
          )}
        </button>
      </div>

      {error && <p className="mt-4 text-center text-red-400">{error}</p>}

      {response && (
        <div className="mt-8 bg-slate-800/40 border border-slate-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-sky-300">Your Personalized Itinerary</h3>
          <div className="prose prose-invert prose-sm sm:prose-base prose-p:text-slate-300 prose-headings:text-sky-400 prose-strong:text-slate-200 prose-ul:list-disc prose-ol:list-decimal prose-li:marker:text-sky-400 max-w-none whitespace-pre-wrap font-sans">
            {response}
          </div>
        </div>
      )}
    </section>
  );
};

export default PlannerView;
