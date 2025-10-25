import React, { useState } from 'react';
import { NewTask, Priority } from '../types';
import { PlusIcon } from './icons';

interface TaskFormProps {
  onAddTask: (task: NewTask) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.Medium);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title,
      description,
      dueDate,
      priority,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority(Priority.Medium);
  };

  return (
    <div>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="title">Title</label>
          <br />
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Finish project proposal"
            required
          />
        </p>
        <p>
          <label htmlFor="description">Description (Optional)</label>
          <br />
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="e.g., Include budget and timeline"
          ></textarea>
        </p>
        <p>
          <label htmlFor="dueDate">Due Date</label>
          <br />
          <input
            type="date"
            id="dueDate"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="priority">Priority</label>
          <br />
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value={Priority.Low}>Low</option>
            <option value={Priority.Medium}>Medium</option>
            <option value={Priority.High}>High</option>
          </select>
        </p>
        <button type="submit">
          <PlusIcon /> Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;