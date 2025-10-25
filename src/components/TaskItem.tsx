import React from 'react';
import { Task, Priority } from '../types';
import { TrashIcon, CheckIcon } from './icons';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const priorityClasses = {
  [Priority.High]: 'border-red-500',
  [Priority.Medium]: 'border-yellow-500',
  [Priority.Low]: 'border-green-500',
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDeleteTask }) => {
  const isCompleted = task.completed;

  return (
    <div className={`bg-white p-4 rounded-md shadow-sm flex items-center space-x-4 border-l-4 ${priorityClasses[task.priority]}`}>
        <div className="flex-1">
            <h3 className={`font-semibold text-slate-800 ${isCompleted ? 'line-through text-slate-400' : ''}`}>
                {task.title}
            </h3>
            {task.description && (
                <p className={`text-sm text-slate-500 ${isCompleted ? 'line-through' : ''}`}>
                    {task.description}
                </p>
            )}
            {task.dueDate && (
                 <p className={`text-xs text-slate-400 mt-1 ${isCompleted ? 'line-through' : ''}`}>
                    Due: {task.dueDate}
                 </p>
            )}
        </div>
        <div className="flex items-center space-x-2">
            <button
                onClick={() => onToggleComplete(task.id)}
                aria-label={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
                className={`p-2 rounded-full hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 ${isCompleted ? 'text-slate-400 hover:text-slate-600 focus:ring-slate-400' : 'text-green-600 hover:text-green-700 focus:ring-green-500'}`}
            >
                <CheckIcon className="w-5 h-5" />
            </button>
            <button
                onClick={() => onDeleteTask(task.id)}
                aria-label="Delete task"
                className="p-2 rounded-full text-red-500 hover:bg-slate-100 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
                <TrashIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
  );
};

export default TaskItem;