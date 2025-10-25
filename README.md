# Smart Planner

A smart planner application that helps you organize your tasks. It uses the Google Gemini API to provide intelligent task suggestions based on your goals.

This is a modern, responsive, and intuitive task management application built with React and Vite.

## Features

- **Create, Read, Update, Delete (CRUD) Tasks**: Manage your tasks with a simple and clean interface.
- **Task Filtering**: View all, active, or completed tasks.
- **Priority-Based Styling**: Tasks are color-coded based on their priority (High, Medium, Low) for easy visual identification.
- **AI-Powered Suggestions**: Describe a goal (e.g., "plan a vacation"), and the AI will break it down into actionable sub-tasks for you.
- **Responsive Design**: Looks and works great on both desktop and mobile devices.

## Tech Stack

- **Frontend**: [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI**: [Google Gemini API](https://ai.google.dev/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd smart-planner
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    You will need a Google Gemini API key.

    Create a file named `.env` in the root of the project and add your API key:
    ```
    API_KEY="YOUR_GEMINI_API_KEY"
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) (or whatever port is shown in your terminal) to view it in the browser.

## Deployment on Vercel

This project is ready to be deployed on [Vercel](https://vercel.com/).

1.  **Push your code to a Git repository** (e.g., GitHub, GitLab, Bitbucket).
2.  **Import your project on Vercel.** Vercel will automatically detect that it's a Vite project and configure the build settings.
3.  **Configure Environment Variables:**
    - In your Vercel project's settings, go to the "Environment Variables" section.
    - Add a new variable with the name `API_KEY` and paste your Google Gemini API key as the value.
4.  **Deploy!** Vercel will build and deploy your application.
