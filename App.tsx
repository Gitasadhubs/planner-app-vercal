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
      const newTasks: Task[] = suggestedTasks.map((taskData) => ({
          ...taskData,
          id: `${new Date().getTime()}-${Math.random()}`,
          completed: false,
      }));
      setTasks(prevTasks => [...newTasks, ...prevTasks]);
  }

  return (
    <div>
      <Header />
      <main>
        <div>
          <div>
            <TaskForm onAddTask={handleAddTask} />
            <SmartSuggestions onAddSuggestedTasks={handleAddSuggestedTasks} />
          </div>
          <div>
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