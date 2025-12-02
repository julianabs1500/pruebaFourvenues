import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Character } from '../../../core/models/character';

@Component({
  selector: 'app-user-new-card',
  standalone: true,
  imports: [],
  templateUrl: './user-new-card.component.html',
  styleUrl: './user-new-card.component.scss'
})
export class UserNewCardComponent {
  @Input() character!: Character;
  @Output() select = new EventEmitter<Character>();
}
