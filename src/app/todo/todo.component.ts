import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../shared/models/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  todoArr: Array<Itodo> = [
    {
      todoItem: 'JS',
      todoId: '123'
    },
    {
      todoItem: 'TS',
      todoId: '124'
    },
    {
      todoItem: 'SASS',
      todoId: '125'
    },
    {
      todoItem: 'FLEX',
      todoId: '126'
    }
  ]
  isInEditMode: boolean = false;
  editId !: string;
  @ViewChild('todoItem') todoItem !: ElementRef

  constructor (
    private _snackBar :MatSnackBar
  ){}

  ngOnInit(): void {
  }

  onTodoAdd() {

    if (this.todoItem.nativeElement.value.length > 0) {
      let todoObj: Itodo = {
        todoItem: this.todoItem.nativeElement.value,
        todoId: Date.now().toString()
      }

      this.todoItem.nativeElement.value = ''
      console.log(todoObj);

      this.todoArr.push(todoObj);

      this._snackBar.open(`The todo item is created successfully!!!`,'Close',{
        horizontalPosition : "left",
        verticalPosition : "top",
        duration : 3000
      })
    }

  }

  trackById(index: number, todo: Itodo) {
    return todo.todoId
  }

  onRemove(id: string) {
    console.log(id);

    let getIndex = this.todoArr.findIndex(t => t.todoId === id);
    this.todoArr.splice(getIndex, 1);
    this._snackBar.open(`The todo with id ${id} is removed successfully!!!`,'Close',{
      horizontalPosition :"left",
      verticalPosition : "top",
      duration :3000
    })
  }

  onEdit(todo:Itodo){
    this.todoItem.nativeElement.value = todo.todoItem;
    this.isInEditMode = true;
    this.editId = todo.todoId;
  }

  onUpdate(){
    let UPDATED_TODO : Itodo = {
      todoItem : this.todoItem.nativeElement.value,
      todoId : this.editId
    }
    console.log(UPDATED_TODO);
    this.todoItem.nativeElement.value = '';

    let getIndex = this.todoArr.findIndex(t => t.todoId === UPDATED_TODO.todoId);
    this.todoArr[getIndex] =UPDATED_TODO;
    this.isInEditMode = false;

    this._snackBar.open(
      `The tod Item updated successfully !!!`,'Close',{
        horizontalPosition : "left",
        verticalPosition : "top",
        duration : 3000
      }
    )
  }

}
