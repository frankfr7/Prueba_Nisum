import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CharacterService } from '../services/character.service';
import { Character } from '../../../core/models/character.model';
import { CharacterDialogComponent } from './character-dialog.component';

/**
 * Character List Component
 * Displays characters in a responsive Material table with CRUD operations
 */
@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './character-list.component.html',
  styleUrl: './character-list.component.css'
})
export class CharacterListComponent implements OnInit {
  private characterService = inject(CharacterService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  displayedColumns: string[] = ['image', 'name', 'status', 'species', 'gender', 'location', 'actions'];
  dataSource: Character[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  loading$ = this.characterService.loading$;
  error$ = this.characterService.error$;

  currentPage = 1;
  totalItems = 0;
  totalItemsFromAPI = 0;
  localChanges = 0; // Track local creates/deletes
  pageSize = 20;
  searchTerm = '';

  ngOnInit(): void {
    this.loadCharacters();

    // Subscribe to characters changes
    this.characterService.characters$.subscribe(characters => {
      this.dataSource = characters;
    });
  }

  /**
   * Load characters from API
   */
  loadCharacters(page: number = 1, resetPaginator: boolean = false): void {
    this.currentPage = page;
    this.characterService.getCharacters(page,
      this.searchTerm ? { name: this.searchTerm } : undefined
    ).subscribe({
      next: (response) => {
        this.totalItemsFromAPI = response.info.count;
        this.updateTotalItems();
        // Only reset paginator when explicitly requested (search/clear)
        if (resetPaginator && this.paginator) {
          this.paginator.pageIndex = 0;
          this.localChanges = 0; // Reset local changes on new search
        }
      },
      error: (error) => {
        this.showMessage('Error al cargar personajes', 'error');
      }
    });
  }

  /**
   * Update total items count including local changes
   */
  private updateTotalItems(): void {
    this.totalItems = Math.max(0, this.totalItemsFromAPI + this.localChanges);
  }

  /**
   * Search characters
   */
  onSearch(): void {
    // Reset to first page when searching
    this.loadCharacters(1, true);
  }

  /**
   * Clear search
   */
  clearSearch(): void {
    this.searchTerm = '';
    this.loadCharacters(1, true);
  }

  /**
   * Handle page change
   */
  onPageChange(event: PageEvent): void {
    this.loadCharacters(event.pageIndex + 1);
  }

  /**
   * Open dialog to create new character
   */
  createCharacter(): void {
    const dialogRef = this.dialog.open(CharacterDialogComponent, {
      width: '600px',
      maxWidth: '95vw',
      data: { character: null, mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.characterService.createCharacter(result).subscribe({
          next: () => {
            this.localChanges++; // Increment local changes
            this.updateTotalItems();
            this.showMessage('Personaje creado exitosamente', 'success');
          },
          error: () => {
            this.showMessage('Error al crear personaje', 'error');
          }
        });
      }
    });
  }

  /**
   * View character details
   */
  viewCharacter(character: Character): void {
    this.dialog.open(CharacterDialogComponent, {
      width: '600px',
      maxWidth: '95vw',
      data: { character, mode: 'view' }
    });
  }

  /**
   * Edit character
   */
  editCharacter(character: Character): void {
    const dialogRef = this.dialog.open(CharacterDialogComponent, {
      width: '600px',
      maxWidth: '95vw',
      data: { character, mode: 'edit' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.characterService.updateCharacter(character.id, result).subscribe({
          next: () => {
            this.showMessage('Personaje actualizado exitosamente', 'success');
          },
          error: () => {
            this.showMessage('Error al actualizar personaje', 'error');
          }
        });
      }
    });
  }

  /**
   * Delete character
   */
  deleteCharacter(character: Character): void {
    if (confirm(`¿Estás seguro de eliminar a ${character.name}?`)) {
      this.characterService.deleteCharacter(character.id).subscribe({
        next: () => {
          // If it was locally created, it's a net zero change
          // Otherwise it's a deletion from the original set
          if (!character.isLocallyCreated) {
            this.localChanges--; // Decrement for API character deletion
          } else {
            this.localChanges--; // Remove the previous increment
          }
          this.updateTotalItems();
          this.showMessage('Personaje eliminado exitosamente', 'success');
        },
        error: () => {
          this.showMessage('Error al eliminar personaje', 'error');
        }
      });
    }
  }

  /**
   * Show snackbar message
   */
  private showMessage(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: type === 'success' ? 'snackbar-success' : 'snackbar-error'
    });
  }

  /**
   * Get status color
   */
  getStatusColor(status: string): string {
    switch (status.toLowerCase()) {
      case 'alive': return 'status-alive';
      case 'dead': return 'status-dead';
      default: return 'status-unknown';
    }
  }
}
