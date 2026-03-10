export class Todo {
  id: number;
  task: string;
  completed: boolean;
  dueDate: string;
  // constructor();
  // constructor(task:string,completed:boolean,id:number)

  constructor(task: string, id: number, dueDate: string) {
    this.id = id;
    this.task = task;
    this.completed = false;
    this.dueDate = dueDate;
  }
}
