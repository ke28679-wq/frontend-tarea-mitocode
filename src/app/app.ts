import { Component, signal } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterOutlet } from '@angular/router';
import { Reservacion } from './reservacion/reservacion';
import { Room } from './room/room';

@Component({
  selector: 'app-root',
  imports: [
    MatTabsModule,
    Room,
    Reservacion
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tareamitocode');
}
