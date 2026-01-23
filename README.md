# Task Management and Productivity Tracker

A fully functional Task Management and Productivity Tracker web application built with **Angular 21**, **TypeScript**, and **Angular Material**. This application allows users to create, update, categorize, and track tasks with persistence using browser localStorage.

## Project Overview

This project demonstrates best practices in Angular application architecture, including:

- ✅ **Component-Based Architecture**: Modular components for task management
- ✅ **TypeScript Interfaces**: Strong typing with `Task` and `Category` interfaces
- ✅ **Angular Services**: Centralized business logic with `TaskService`
- ✅ **Reactive Forms**: Form validation with reactive forms module
- ✅ **Data Binding**: Two-way and property binding for dynamic UI updates
- ✅ **Angular Routing**: Client-side navigation with lazy loading support
- ✅ **Angular Material**: Professional UI components and styling
- ✅ **localStorage Persistence**: Task data persists across browser sessions
- ✅ **RxJS Observables**: Reactive data management with BehaviorSubject

## Features

### Core Features
- **Create Tasks**: Add new tasks with title, description, priority, category, and due date
- **View Tasks**: Display all tasks in a responsive table with filtering
- **Edit Tasks**: Update task details and properties
- **Delete Tasks**: Remove tasks with confirmation
- **Filter by Status**: Filter tasks by Pending, In Progress, or Completed status
- **Update Task Status**: Change task status directly from the list

### Task Properties
Each task includes:
- **Title**: Task name (required, min 3 characters)
- **Description**: Detailed task information (required, min 5 characters)
- **Status**: Pending, In Progress, or Completed
- **Priority**: Low, Medium, or High
- **Category**: Work, Personal, Shopping, Health, or Finance
- **Due Date**: Task deadline (date picker included)
- **ID**: Unique identifier assigned automatically

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── task.model.ts           # Task and Category interfaces
│   ├── services/
│   │   └── task.service.ts         # Task CRUD operations and state management
│   ├── components/
│   │   ├── navbar/                 # Navigation header
│   │   ├── task-list/              # Display and manage tasks
│   │   ├── task-form/              # Create/edit task form
│   │   └── task-detail/            # View task details
│   ├── app.routes.ts               # Application routing configuration
│   ├── app.config.ts               # Application configuration
│   ├── app.ts                      # Root component
│   └── app.html                    # Root template
├── index.html                      # HTML entry point
├── main.ts                         # Bootstrap application
└── styles.css                      # Global styles
```

## Technology Stack

- **Framework**: Angular 21
- **Language**: TypeScript 5.9
- **UI Library**: Angular Material 21.1
- **Forms**: Reactive Forms Module
- **State Management**: RxJS Observables
- **Styling**: CSS with Material Design
- **Build Tool**: Angular CLI 21.1
- **Package Manager**: npm 11.6.2

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI v21 or higher

### Installation

1. **Clone the repository** (or navigate to the project folder):
```bash
cd task-tracker
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm start
# or
ng serve
```

4. **Open your browser** and navigate to:
```
http://localhost:4200
```

## Usage Guide

### Creating a Task
1. Click the **"New Task"** button in the navbar
2. Fill in all required fields:
   - **Title**: Enter task name (minimum 3 characters)
   - **Description**: Provide details (minimum 5 characters)
   - **Status**: Select from Pending, In Progress, or Completed
   - **Priority**: Choose Low, Medium, or High
   - **Category**: Select Work, Personal, Shopping, Health, or Finance
   - **Due Date**: Pick a date from the calendar
3. Click **"Create Task"** to save

### Viewing Tasks
1. Navigate to the **"Tasks"** page
2. View all tasks in a table format
3. See task title, status (color-coded), priority, category, and due date

### Filtering Tasks
1. Use the **"Filter by Status"** dropdown
2. Select a status to view only tasks with that status
3. Select "All Tasks" to reset the filter

### Editing a Task
1. Click the **edit icon** (pencil) next to any task
2. Modify the task fields
3. Click **"Update Task"** to save changes

### Viewing Task Details
1. Click the **visibility icon** next to any task
2. View complete task information
3. Update task status from the dropdown
4. Edit or delete the task from this page

### Deleting a Task
1. Click the **delete icon** (trash) next to any task in the list
2. OR click **"Delete Task"** from the task detail page
3. Confirm the deletion when prompted

## Component Details

### Navbar Component (`navbar`)
- Displays application title
- Navigation buttons (Tasks, New Task)
- Material Toolbar with icons

**Files**:
- [navbar.ts](src/app/components/navbar/navbar.ts)
- [navbar.html](src/app/components/navbar/navbar.html)
- [navbar.css](src/app/components/navbar/navbar.css)

### Task List Component (`task-list`)
- Displays all tasks in a Material Table
- Filter functionality by status
- Action buttons for edit, view, and delete
- Shows task count
- Color-coded status and priority badges

**Files**:
- [task-list.ts](src/app/components/task-list/task-list.ts)
- [task-list.html](src/app/components/task-list/task-list.html)
- [task-list.css](src/app/components/task-list/task-list.css)

### Task Form Component (`task-form`)
- Create new tasks
- Edit existing tasks (with route parameter `:id`)
- Form validation with error messages
- Material form fields with date picker
- Cancel and submit buttons

**Features**:
- Reactive Forms for validation
- Custom error message helper
- Form auto-population for edit mode

**Files**:
- [task-form.ts](src/app/components/task-form/task-form.ts)
- [task-form.html](src/app/components/task-form/task-form.html)
- [task-form.css](src/app/components/task-form/task-form.css)

### Task Detail Component (`task-detail`)
- View complete task information
- Update task status with dropdown
- Edit task link
- Delete task functionality
- Back to list navigation
- Handles "not found" scenario

**Files**:
- [task-detail.ts](src/app/components/task-detail/task-detail.ts)
- [task-detail.html](src/app/components/task-detail/task-detail.html)
- [task-detail.css](src/app/components/task-detail/task-detail.css)

## Service: TaskService

### Methods

```typescript
getTasks(): Task[]                                    // Get all tasks
getTasks$(): Observable<Task[]>                      // Get tasks as observable
getTaskById(id: number): Task | undefined            // Find specific task
addTask(task: Omit<Task, 'id'>): Task               // Create new task
updateTask(id: number, updatedTask: Partial<Task>): Task | undefined  // Update task
deleteTask(id: number): void                         // Delete task
updateTaskStatus(taskId: number, status: string): void  // Change task status
getTasksByStatus(status: string): Task[]            // Filter by status
getTasksByCategory(category: string): Task[]        // Filter by category
getTasksByPriority(priority: string): Task[]        // Filter by priority
```

### Data Persistence
- Tasks are automatically saved to browser `localStorage` under the key `'tasks'`
- Data persists across browser sessions
- RxJS `BehaviorSubject` for reactive updates

## Routing Configuration

```typescript
Routes:
/               → Redirects to /tasks
/tasks          → Task List page (TaskList component)
/add-task       → Create Task form (TaskForm component)
/edit-task/:id  → Edit Task form (TaskForm component)
/task-detail/:id → Task Detail page (TaskDetail component)
/**             → Wildcard route (redirects to /tasks)
```

## Form Validation

### Task Form Validators
- **Title**: Required, minimum 3 characters
- **Description**: Required, minimum 5 characters
- **Status**: Required
- **Priority**: Required
- **Category**: Required
- **Due Date**: Required

Error messages display for invalid fields when touched.

## Styling

### Material Theme
- Pre-built theme: **Indigo-Pink** from Angular Material
- Responsive design with mobile support
- Material Design icons for actions
- Color-coded status and priority badges

### Color Scheme
- **Primary**: #1976d2 (Indigo)
- **Accent**: #ff4081 (Pink)
- **Warn**: #ff9800 (Orange)
- **Low Priority**: #4CAF50 (Green)
- **Medium Priority**: #FF9800 (Orange)
- **High Priority**: #F44336 (Red)

## Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run unit tests
npm test

# Build and watch for changes
npm run watch

# Generate new component
ng generate component components/my-component
```

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add drag-and-drop for task reordering
- Implement task categories with custom colors
- Add search functionality
- Create task subtasks/checklists
- Add task reminders/notifications
- Implement user authentication
- Backend integration with REST API
- Export tasks to CSV/PDF
- Implement undo/redo functionality
- Add task duplication

## Troubleshooting

### Port 4200 Already in Use
```bash
ng serve --port 4300
```

### Clear Cache and Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Material Icons Not Displaying
- Ensure Material Icons are loaded in `index.html`
- Check browser console for network errors

### localStorage Not Working
- Check if cookies/storage are disabled in browser
- Private/Incognito mode may limit storage

## Contributing

To enhance this project:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Commit with clear messages
5. Submit a pull request

## License

This project is open-source and available under the MIT License.

## Support

For issues or questions:
1. Check the [Angular Documentation](https://angular.dev)
2. Review [Angular Material Documentation](https://material.angular.io)
3. Check browser console for error messages

---

**Happy Task Tracking!** 🚀

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
