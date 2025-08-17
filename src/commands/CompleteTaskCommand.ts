import { AbstractCommand } from "./AbstractCommand";
import { TaskList } from "../models/TaskList";
import { Task } from "../models/Task";

export class CompleteTaskCommand extends AbstractCommand {
  private previousState: boolean | undefined;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private completed: boolean = true
  ) {
    super();
  }

  execute(): void {
    const task = this.taskList.getById(this.taskId)
    if (!task) { 
      return
    }
    this.previousState = task.completed
    this.taskList.updateTask(this.taskId, {completed:this.completed})
    
  }

  undo(): void {
    if (this.previousState === undefined) { 
      return
    }
    this.taskList.updateTask(this.taskId, {completed:this.previousState})

  }
}
