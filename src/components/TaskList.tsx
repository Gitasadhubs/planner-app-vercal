import React, { useState, useMemo } from 'react';
import { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

type FilterType = 'all' | 'active' | 'completed';

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleComplete, onDeleteTask }) => {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'all':
      default:
        return tasks;
    }
  }, [tasks, filter]);
  
  const getFilterButtonClasses = (buttonFilter: FilterType) => {
    const baseClasses = "px-4 py-2 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500";
    if (filter === buttonFilter) {
      return `${baseClasses} bg-indigo-100 text-indigo-700`;
    }
    return `${baseClasses} text-slate-500 hover:bg-slate-50`;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-slate-700">Your Tasks</h2>
        <div className="flex items-center space-x-2">
          <button onClick={() => setFilter('all')} className={getFilterButtonClasses('all')}>All</button>
          <button onClick={() => setFilter('active')} className={getFilterButtonClasses('active')}>Active</button>
          <button onClick={() => setFilter('completed')} className={getFilterButtonClasses('completed')}>Completed</button>
        </div>
      </div>
      
      {filteredTasks.length > 0 ? (
        <div className="space-y-3">
          {filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-slate-500">No tasks here. Add one to get started!</p>
        </div>
      )}
    </div>
  );
};

export default TaskList;