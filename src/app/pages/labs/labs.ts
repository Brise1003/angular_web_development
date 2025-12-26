import { Component, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-labs',
  imports: [ CommonModule, ReactiveFormsModule],
  templateUrl: './labs.html',
  styleUrl: './labs.css',
})
export class Labs {
  title ='todoapp';
  welcome = 'hola';
  tasks = signal([
    'Instalar el Angular CLI',
    'Crear compomponentes',
    'Instalar componentes'
  ]);

  name = signal('Francisco');
  age = 32;
  disabled= true;
  img = 'https://w3schools.com/howto/img_avatar.png'

  person = signal({
    name : 'Ana',
    age : 32,
    avatar : 'https://w3schools.com/howto/img_avatar.png'
  });

  clickHandler(){
    alert('Hola');
  }

  changeHandler( event : Event  ){
    const input = event.target as HTMLInputElement;
    const newValue = input.value;
    this.name.set( newValue );
  }

  keydownHandler( event : KeyboardEvent ){
    const input = event.target as HTMLInputElement;
    console.log( input );
  }

  changeAge( event : Event  ){
    const input = event.target as HTMLInputElement;
    const newValue = input.value;
    this.person.update( prevState =>{
      return {
        ...prevState,
        age:parseInt(newValue)
      }
    }
     );
  }

  changeName( event : Event  ){
    const input = event.target as HTMLInputElement;
    const newValue = input.value;
    this.person.update( prevState =>{
      return {
        ...prevState,
        name:newValue
      }
    }
     );
  }

  constructor(){
    this.colorCtrl.valueChanges.subscribe( value => { console.log( value )});
  }

  colorCtrl = new FormControl(

  );
}
