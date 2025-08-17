import { AbstractCommand } from "./AbstractCommand";
import { TaskList } from "../models/TaskList";
import { Task } from "../models/Task";

export class UpdateTaskCommand extends AbstractCommand {
  private oldTask: Task | undefined;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private updates: Partial<Task>
  ) {
    super();
  }

  execute(): void {
    this.oldTask = this.taskList.getById(this.taskId)
     this.taskList.updateTask(this.taskId,this.updates)
  }

  undo(): void {
    if (!this.oldTask) return
    this.taskList.updateTask(this.taskId, this.oldTask)
  }
}
