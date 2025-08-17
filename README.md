# 📢 Design Patterns – Homework 10: Command Pattern (TODO App)  
This is a homework assignment for the Design Patterns course.  

---

## ✨ Description  
The goal of this homework is to implement a simple but functional **TODO application** using the **Command design pattern**.  

Each user action (add, update, complete, remove) is encapsulated in its own command class, which allows the system to support **undo/redo operations** via a centralized command history.  

The application runs in the console and demonstrates step-by-step execution, undoing, and redoing of task operations.  

---

## 🛠 Features  

### Command-based actions  
- **AddTaskCommand** → adds a new task to the list.  
- **UpdateTaskCommand** → updates task fields (title, description, priority, etc.).  
- **CompleteTaskCommand** → changes the task’s completion status.  
- **RemoveTaskCommand** → removes a task and stores it for possible restoration.  

### Undo/Redo support  
All actions can be undone (`undo()`) or redone (`redo()`) using the `CommandHistory` manager.  

### Task model includes:  
- `id`: unique identifier  
- `title`: task title  
- `description`: optional description  
- `completed`: status flag  
- `createdAt`: creation date  
- `dueDate`: optional deadline  
- `priority`: low / medium / high  
- `tags`: optional list of tags  

---

## 🧩 Design Pattern: Command  

The **Command pattern** is applied as follows:  

- **Command interface** → defines `execute()`, `undo()`, and `redo()` methods.  
- **AbstractCommand** → provides a default `redo()` implementation.  
- **Concrete commands** → implement specific task operations (`AddTaskCommand`, `RemoveTaskCommand`, `UpdateTaskCommand`, `CompleteTaskCommand`).  
- **CommandHistory** → manages the list of executed commands and supports undo/redo navigation.  
- **TaskManager** → acts as a service layer, combining `TaskList` with `CommandHistory` and exposing high-level methods (`addTask`, `updateTask`, `completeTask`, `removeTask`, `undo`, `redo`).  

---

## 📁 File Structure  

```
src/
├── commands/
│   ├── Command.ts              # Base Command interface
│   ├── AbstractCommand.ts      # Abstract implementation with default redo()
│   ├── AddTaskCommand.ts       # Add new task (implemented)
│   ├── RemoveTaskCommand.ts    # Remove task (implemented)
│   ├── UpdateTaskCommand.ts    # Update task fields (implemented)
│   ├── CompleteTaskCommand.ts  # Mark task as completed/uncompleted (implemented)
│   └── CommandHistory.ts       # History manager for undo/redo
├── models/
│   ├── Task.ts                 # Task model definition
│   └── TaskList.ts             # Collection of tasks with operations
├── services/
│   └── TaskManager.ts          # High-level manager using commands + history
└── main.ts                     # Demo of functionality
```

---

## 🚀 How to Run  

1. Install dependencies:  
   ```bash
   npm install
   ```

2. Run the demo:  
   ```bash
   npx ts-node ./src/main.ts
   ```

---

## ✅ Expected Flow  

1. Add a new task.  
2. Update task fields (title, priority, etc.).  
3. Mark the task as completed.  
4. Remove the task.  
5. Undo all actions step by step: remove → complete → update → add.  
6. Redo all actions step by step: add → update → complete → remove.  

At each step, the current state of the task list is printed to the console.  
