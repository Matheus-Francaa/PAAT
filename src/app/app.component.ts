import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.home.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
}
