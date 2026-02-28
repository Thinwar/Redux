# Redux ToDo Application

A simple to-do list built using Create React App and Redux Toolkit.

## Features

- Add new tasks with descriptions
- Toggle tasks as done/not done
- Filter tasks by status (all, done, not done)
- Edit or delete existing tasks

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

- `src/store.js` contains the Redux slice and store configuration.
- `src/components/AddTask.js` form for adding todos.
- `src/components/ListTask.js` renders filtered list of tasks.
- `src/components/Task.js` individual task item with edit/delete.
- `src/App.js` holds filter state and composes UI.

Feel free to enhance styling or add persistence!
