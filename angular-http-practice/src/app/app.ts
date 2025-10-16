import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataList } from './components/data-list/data-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DataList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-http-practice');
}
