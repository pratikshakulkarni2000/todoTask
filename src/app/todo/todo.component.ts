import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../shared/models/todo';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

todoArr : Array<Itodo> = [
  {
    todoItem : 'JS',
    todoId : '123'
  },
  {
    todoItem : 'TS',
    todoId : '124'
  },
  {
    todoItem : 'SASS',
    todoId : '125'
  },
  {
    todoItem : 'FLEX',
    todoId : '126'
  }
]

  @ViewChild('todoItem') todoItem !: ElementRef

  ngOnInit(): void {
  }

  onTodoAdd(){
    let todoObj : Itodo = {
      todoItem : this.todoItem.nativeElement.value,
      todoId : Date.now().toString()
    }

    this.todoItem.nativeElement.value = ''
    console.log(todoObj);

    this.todoArr.push(todoObj);

  }

  trackById (index: number, todo: Itodo){
    return todo.todoId
  }

  onRemove(id:string){
    console.log(id);

    let getIndex = this.todoArr.findIndex(t => t.todoId === id);
    this.todoArr.splice(getIndex,1)
  }

}
