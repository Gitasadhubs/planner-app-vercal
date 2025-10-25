import React, { useState } from 'react';
import { getTaskSuggestions } from '../services/geminiService';
import { NewTask } from '../types';
import { SparklesIcon } from './icons';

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
    <div>
      <h2>
        <SparklesIcon />
        AI Task Suggester
      </h2>
      <p>Describe a goal, and we'll break it down into tasks for you.</p>
      
      <div>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Plan a weekend trip"
          disabled={isLoading}
        />
        <button 
            onClick={handleGetSuggestions} 
            disabled={isLoading || !goal.trim()}
        >
          {isLoading ? (
            'Generating...'
          ) : (
             <>
               <SparklesIcon />
               Suggest Tasks
            </>
          )}
        </button>
      </div>

      {error && <p>{error}</p>}

      {suggestions.length > 0 && (
        <div>
          <h3>Suggested Tasks:</h3>
          <ul>
            {suggestions.map((s, index) => (
              <li key={index}>
                <p><b>{s.title}</b></p>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
          <button
            onClick={handleAddAll}
          >
            Add All to My Tasks
          </button>
        </div>
      )}
    </div>
  );
};

export default SmartSuggestions;