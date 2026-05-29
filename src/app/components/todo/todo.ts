import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Todo {
  text: string;
  completed: boolean;
  createdAt: string;
  completedAt: string | null;
  dueDate?: string | null;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TodoComponent implements OnInit {

  todoText: string = '';
  dueDate: string = '';
  todos: Todo[] = [];

  ngOnInit(): void {
    const saved = localStorage.getItem('todos');
    if (saved) {
      this.todos = JSON.parse(saved);
    }
  }

  // ✅ CLEAN GETTERS (NO HTML WARNINGS)
  get remainingTasks(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  get totalTasks(): number {
    return this.todos.length;
  }

  get completedTasks(): number {
    return this.todos.filter(t => t.completed).length;
  }

  // 💾 SAVE
  private saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  // ➕ ADD TODO
  addTodo() {
    if (this.todoText.trim() === '') return;

    this.todos.push({
      text: this.todoText,
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
      dueDate: this.dueDate || null
    });

    this.todoText = '';
    this.dueDate = '';
    this.saveTodos();
  }

  // ❌ DELETE
  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.saveTodos();
  }

  // ✔ TOGGLE COMPLETE
  toggleTodo(index: number) {
    const todo = this.todos[index];

    todo.completed = !todo.completed;

    if (todo.completed) {
      todo.completedAt = new Date().toISOString();
    } else {
      todo.completedAt = null;
    }

    this.saveTodos();
  }
}