import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Character } from '../../../core/models/character.model';

export interface DialogData {
  character: Character | null;
  mode: 'create' | 'edit' | 'view';
}

/**
 * Character Dialog Component
 * Handles create, edit, and view operations for characters
 */
@Component({
  selector: 'app-character-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './character-dialog.component.html',
  styleUrl: './character-dialog.component.css'
})
export class CharacterDialogComponent implements OnInit {
  characterForm!: FormGroup;
  isViewMode: boolean;
  isEditMode: boolean;
  isCreateMode: boolean;

  statusOptions = ['Alive', 'Dead', 'unknown'];
  genderOptions = ['Male', 'Female', 'Genderless', 'unknown'];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CharacterDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.isViewMode = data.mode === 'view';
    this.isEditMode = data.mode === 'edit';
    this.isCreateMode = data.mode === 'create';
  }

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Initialize form with validators
   */
  private initForm(): void {
    const character = this.data.character;

    this.characterForm = this.fb.group({
      name: [
        { value: character?.name || '', disabled: this.isViewMode },
        [Validators.required, Validators.minLength(3)]
      ],
      status: [
        { value: character?.status || 'unknown', disabled: this.isViewMode },
        Validators.required
      ],
      species: [
        { value: character?.species || '', disabled: this.isViewMode },
        [Validators.required, Validators.minLength(2)]
      ],
      type: [
        { value: character?.type || '', disabled: this.isViewMode }
      ],
      gender: [
        { value: character?.gender || 'unknown', disabled: this.isViewMode },
        Validators.required
      ],
      originName: [
        { value: character?.origin.name || '', disabled: this.isViewMode }
      ],
      locationName: [
        { value: character?.location.name || '', disabled: this.isViewMode }
      ],
      image: [
        { value: character?.image || '', disabled: this.isViewMode },
        Validators.pattern(/^https?:\/\/.+/)
      ]
    });
  }

  /**
   * Get dialog title based on mode
   */
  getTitle(): string {
    switch (this.data.mode) {
      case 'create': return 'Crear Nuevo Personaje';
      case 'edit': return 'Editar Personaje';
      case 'view': return 'Detalles del Personaje';
      default: return '';
    }
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    if (this.characterForm.valid) {
      const formValue = this.characterForm.getRawValue();

      const characterData: Partial<Character> = {
        name: formValue.name,
        status: formValue.status,
        species: formValue.species,
        type: formValue.type,
        gender: formValue.gender,
        origin: {
          name: formValue.originName,
          url: ''
        },
        location: {
          name: formValue.locationName,
          url: ''
        },
        image: formValue.image || 'https://via.placeholder.com/300'
      };

      this.dialogRef.close(characterData);
    }
  }

  /**
   * Close dialog
   */
  onCancel(): void {
    this.dialogRef.close();
  }

  /**
   * Get error message for a field
   */
  getErrorMessage(fieldName: string): string {
    const field = this.characterForm.get(fieldName);

    if (field?.hasError('required')) {
      return 'Este campo es requerido';
    }

    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }

    if (field?.hasError('pattern')) {
      return 'URL inválida (debe comenzar con http:// o https://)';
    }

    return '';
  }
}
