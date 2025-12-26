import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
    tasks = signal([
     'Instalar el Angular CLI',
    'Crear compomponentes',
    'Instalar componentes'
  ]);

  addTask( title: string ){
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };
    this.tasks.update( (tasks) => [...tasks, newTask] );
  }

  removeTask( index: number ){
    this.tasks.update((task) => task.filter((task, position) => position !== index ));
  }


}
