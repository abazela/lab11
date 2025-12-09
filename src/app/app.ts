import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Random} from './random/random';
import {ListComponent} from './list/list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ ListComponent, Random, Random],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('lab11');
  zmienna: string= "jajko"

}
