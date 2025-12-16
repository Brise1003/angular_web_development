import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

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
}
