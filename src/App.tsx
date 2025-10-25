import React, { useState } from 'react';
import { Task, NewTask, Priority } from './types';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import SmartSuggestions from './components/SmartSuggestions';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Prepare presentation slides',
      description: 'Cover Q1 results and Q2 forecast.',
      dueDate: '2024-08-15',
      priority: Priority.High,
      completed: false
    },
    {
      id: '2',
      title: 'Book dentist appointment',
      description: '',
      dueDate: '2024-08-20',
      priority: Priority.Medium,
      completed: false
    },
    {
      id: '3',
      title: 'Weekly grocery shopping',
      description: 'Milk, bread, eggs, and vegetables.',
      dueDate: '2024-08-10',
      priority: Priority.Low,
      completed: true
    }
  ]);

  const handleAddTask = (newTaskData: NewTask) => {
    const newTask: Task = {
      ...newTaskData,
      id: new Date().getTime().toString(),
      completed: false,
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const handleToggleComplete = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };
  
  const handleAddSuggestedTasks = (suggestedTasks: NewTask[]) => {
      const newTasks: Task[] = suggestedTasks.map((taskData, index) => ({
          ...taskData,
          id: `${new Date().getTime()}-${index}`,
          completed: false,
      }));
      setTasks(prevTasks => [...newTasks, ...prevTasks]);
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <TaskForm onAddTask={handleAddTask} />
            <SmartSuggestions onAddSuggestedTasks={handleAddSuggestedTasks} />
          </div>
          <div className="lg:col-span-2">
            <TaskList
              tasks={tasks}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;