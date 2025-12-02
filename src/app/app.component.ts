import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RickMortyService } from './services/rick-morty.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet/>`
})
export class AppComponent {
}

