import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovComponent } from "./components/mov/mov.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MovComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mov';
}
