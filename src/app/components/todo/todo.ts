import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TodoComponent implements OnInit {

  todoText: string = '';

  todos: any[] = [];

  ngOnInit(): void {

    const savedTodos = localStorage.getItem('todos');

    if(savedTodos) {
      this.todos = JSON.parse(savedTodos);
    }

  }

  saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  addTodo() {

    if(this.todoText.trim() === '') return;

    this.todos.push({
      text: this.todoText,
      completed: false
    });

    this.saveTodos();

    this.todoText = '';
  }

  deleteTodo(index: number) {

    this.todos.splice(index, 1);

    this.saveTodos();
  }

  toggleTodo(index: number) {

    this.todos[index].completed =
      !this.todos[index].completed;

    this.saveTodos();
  }

}