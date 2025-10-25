import React, { useState } from 'react';
import { getTaskSuggestions } from '../services/geminiService';
import { NewTask } from '../types';
import { SparklesIcon, LoaderIcon } from './icons';

interface SmartSuggestionsProps {
  onAddSuggestedTasks: (tasks: NewTask[]) => void;
}

type SuggestedTask = Omit<NewTask, 'dueDate'>;

const SmartSuggestions: React.FC<SmartSuggestionsProps> = ({ onAddSuggestedTasks }) => {
  const [goal, setGoal] = useState('');
  const [suggestions, setSuggestions] = useState<SuggestedTask[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestions = async () => {
    if (!goal.trim()) return;
    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      const result = await getTaskSuggestions(goal);
      setSuggestions(result);
    } catch (err) {
      setError('Failed to get suggestions. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAddAll = () => {
      const tasksToAdd: NewTask[] = suggestions.map(suggestion => ({
          ...suggestion,
          dueDate: '' // Default due date
      }));
      onAddSuggestedTasks(tasksToAdd);
      setSuggestions([]); // Clear suggestions after adding
      setGoal(''); // Clear goal input
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center space-x-2 mb-2">
        <SparklesIcon className="w-6 h-6 text-indigo-500" />
        <h2 className="text-xl font-semibold text-slate-700">
            AI Task Suggester
        </h2>
      </div>
      <p className="text-sm text-slate-500 mb-4">Describe a goal, and we'll break it down into tasks for you.</p>
      
      <div className="flex space-x-2">
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Plan a weekend trip"
          disabled={isLoading}
          className="flex-grow block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
        <button 
            onClick={handleGetSuggestions} 
            disabled={isLoading || !goal.trim()}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
                <LoaderIcon className="w-5 h-5 mr-2" />
                Generating...
            </>
          ) : (
             <>
               <SparklesIcon className="w-5 h-5 mr-2" />
               Suggest Tasks
            </>
          )}
        </button>
      </div>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      {suggestions.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-medium text-slate-700">Suggested Tasks:</h3>
          <ul className="mt-2 space-y-3 bg-slate-50 p-4 rounded-md">
            {suggestions.map((s, index) => (
              <li key={index} className="border-b border-slate-200 pb-2 last:border-b-0">
                <p className="font-semibold text-slate-800">{s.title}</p>
                <p className="text-sm text-slate-600">{s.description}</p>
              </li>
            ))}
          </ul>
          <button
            onClick={handleAddAll}
            className="mt-4 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Add All to My Tasks
          </button>
        </div>
      )}
    </div>
  );
};

export default SmartSuggestions;