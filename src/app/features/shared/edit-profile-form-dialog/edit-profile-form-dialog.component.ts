import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { Character } from '../../../core/models/character';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-edit-profile-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './edit-profile-form-dialog.component.html',
})
export class EditProfileFormDialogComponent {
  form: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditProfileFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { profile: Character }
  ) {
    this.form = this.fb.group({
      name: [data.profile.name],
      status: [data.profile.status],
      species: [data.profile.species],
      gender: [data.profile.gender]
    });
  }

  onCancel() {
    this.dialogRef.close({ action: 'cancel' });
  }

  onSubmit() {
    const updatedProfile: Character = {
      ...this.data.profile,
      ...this.form.value
    };
    this.dialogRef.close({ action: 'update', profile: updatedProfile });
  }

  onDelete() {
    this.dialogRef.close({ action: 'delete' });
  }
}
