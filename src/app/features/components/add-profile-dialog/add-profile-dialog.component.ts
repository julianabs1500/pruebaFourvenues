import { Component, inject } from '@angular/core';
import { RickMortyService } from '../../../services/rick-morty.service';
import { Character } from '../../../core/models/character';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-profile-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './add-profile-dialog.component.html',
  styleUrl: './add-profile-dialog.component.scss'
})
export class AddProfileDialogComponent {
  private api = inject(RickMortyService);
  private dialogRef = inject(MatDialogRef<AddProfileDialogComponent>);

  characters: Character[] = [];
  loading = true;

  constructor() {
    this.loadCharacters();
  }

  loadCharacters() {
    this.api.getRandomCharacters().subscribe({
      next: (res: Character[]) => {
        this.characters = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading characters:', err);
        this.loading = false;
      }
    });
  }

  selectCharacter(char: Character) {
    this.dialogRef.close(char);
  }

  close() {
    this.dialogRef.close(null);
  }
}
