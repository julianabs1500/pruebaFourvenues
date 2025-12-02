import { Component, inject } from '@angular/core';
import { RickMortyService } from '../../../../services/rick-morty.service';
import { Character } from '../../../../core/models/character';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { NgFor } from '@angular/common';
import { UserCreatedIconComponent } from '../../../components/user-created-icon/user-created-icon.component';
import { trigger, transition, style, animate } from '@angular/animations';
import { EditProfileDialogComponent } from '../../../shared/edit-profile-dialog/edit-profile-dialog.component';
import { EditProfileFormDialogComponent } from '../../../shared/edit-profile-form-dialog/edit-profile-form-dialog.component';
import { AddProfileDialogComponent } from '../../../components/add-profile-dialog/add-profile-dialog.component';

import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-selection-page',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    NgFor,
    UserCreatedIconComponent,

  ],
  templateUrl: './profile-selection-page.component.html',
  styleUrls: ['./profile-selection-page.component.scss'],
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('300ms ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        )
      ]),
      transition(':leave', [
        animate('200ms ease-in',
          style({ opacity: 0, transform: 'translateY(15px)' })
        )
      ])
    ])
  ]
})
export class ProfileSelectionPageComponent {

  private api = inject(RickMortyService);
  private dialog = inject(MatDialog);
  editMode = false;
  private router = inject(Router);

  profiles: Character[] = [];

  get hasProfiles(): boolean {
    return this.profiles.length > 0;
  }
  constructor() {
    this.loadProfilesFromLocalStorage();
  }

  loadProfilesFromLocalStorage() {
    try {
      const stored = localStorage.getItem('profiles');
      this.profiles = stored ? JSON.parse(stored) : [];
    } catch {
      this.profiles = [];
    }
  }

  saveProfiles() {
    localStorage.setItem('profiles', JSON.stringify(this.profiles));
  }

  addNewProfile() {
    const dialogRef = this.dialog.open(AddProfileDialogComponent, {
      width: '400px',
      maxHeight: '80vh',
      panelClass: 'custom-dialog-panel'
    });

    dialogRef.afterClosed().subscribe((selected: Character | null) => {
      if (selected) {
        this.profiles.push(selected);
        this.saveProfiles();
      }
    });
  }


  selectProfile(profile: Character) {
    console.log('click', this.editMode);

    if (!this.editMode) {
      localStorage.setItem('selectedProfile', JSON.stringify(profile));

      this.router.navigate(['/collection-list']);
      return;
    }

    const dialogRef = this.dialog.open(EditProfileFormDialogComponent, {
      width: '400px',
      panelClass: 'custom-dialog-panel',
      data: { profile }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;

      if (result.action === 'update' && result.profile) {
        const index = this.profiles.findIndex(p => p.id === profile.id);
        if (index !== -1) {
          this.profiles[index] = result.profile;
          this.saveProfiles();
        }
      } else if (result.action === 'delete') {
        this.deleteProfile(profile.id);
      }

      this.editMode = false;
    });
  }


  deleteProfile(id: number) {
    this.profiles = this.profiles.filter(p => p.id !== id);
    this.saveProfiles();
  }


  toggleEdit() {
    const dialogRef = this.dialog.open(EditProfileDialogComponent, {
      width: '350px',
      panelClass: 'custom-dialog-panel'
    });

    dialogRef.afterClosed().subscribe(result => {
      this.editMode = result === true;
    });
  }

}
