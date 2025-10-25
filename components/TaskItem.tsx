import React from 'react';
import { Task } from '../types';
import { TrashIcon, CheckIcon } from './icons';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDeleteTask }) => {
  return (
    <div>
        <hr />
        <h3>
            {task.title} {task.completed && '(Completed)'}
        </h3>
        {task.description && (
            <p>
            {task.description}
            </p>
        )}
        <p>Priority: {task.priority}</p>
        <p>Due: {task.dueDate || 'No due date'}</p>
        <button
            onClick={() => onToggleComplete(task.id)}
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
            <CheckIcon />
            {task.completed ? ' Undo' : ' Complete'}
        </button>
        <button
            onClick={() => onDeleteTask(task.id)}
            aria-label="Delete task"
        >
            <TrashIcon /> Delete
        </button>
    </div>
  );
};

export default TaskItem;