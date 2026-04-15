import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Commades } from "./commades/commades";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Commades],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
