import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Character } from '../../../core/models/character';

@Component({
  selector: 'app-user-created-icon',
  standalone: true,
  imports: [],
  templateUrl: './user-created-icon.component.html',
  styleUrl: './user-created-icon.component.scss'
})
export class UserCreatedIconComponent {
  @Input() profile!: Character;
  @Output() select = new EventEmitter<Character>();
}
