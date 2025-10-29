import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap, catchError, of } from 'rxjs';
import { HttpBaseService } from '../../../core/services/http-base.service';
import { Character, ApiResponse, CharacterFilter } from '../../../core/models/character.model';

/**
 * Character Service - Implements Repository Pattern
 * Manages character data and API communication
 */
@Injectable({
  providedIn: 'root'
})
export class CharacterService extends HttpBaseService<Character> {
  protected override apiUrl = 'https://rickandmortyapi.com/api/character';

  // State management using BehaviorSubject (Observable Pattern)
  private charactersSubject = new BehaviorSubject<Character[]>([]);
  public characters$ = this.charactersSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  /**
   * Get all characters with optional filters
   */
  getCharacters(page: number = 1, filters?: CharacterFilter): Observable<ApiResponse<Character>> {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    const params = this.buildParams({
      page: page.toString(),
      ...filters
    });

    return this.get<ApiResponse<Character>>('', params).pipe(
      tap(response => {
        this.charactersSubject.next(response.results);
        this.loadingSubject.next(false);
      }),
      catchError(error => {
        this.errorSubject.next('Error al cargar personajes');
        this.loadingSubject.next(false);
        throw error;
      })
    );
  }

  /**
   * Get character by ID
   */
  getCharacterById(id: number): Observable<Character> {
    this.loadingSubject.next(true);
    return this.get<Character>(`/${id}`).pipe(
      tap(() => this.loadingSubject.next(false)),
      catchError(error => {
        this.errorSubject.next('Error al cargar personaje');
        this.loadingSubject.next(false);
        throw error;
      })
    );
  }

  /**
   * Get multiple characters by IDs
   */
  getCharactersByIds(ids: number[]): Observable<Character[]> {
    this.loadingSubject.next(true);
    const idsString = ids.join(',');
    return this.get<Character[]>(`/${idsString}`).pipe(
      tap(() => this.loadingSubject.next(false)),
      catchError(error => {
        this.errorSubject.next('Error al cargar personajes');
        this.loadingSubject.next(false);
        throw error;
      })
    );
  }

  /**
   * Search characters by name
   */
  searchCharacters(name: string): Observable<ApiResponse<Character>> {
    return this.getCharacters(1, { name });
  }

  /**
   * Local CRUD operations (simulated since API is read-only)
   */

  /**
   * Create character (simulated locally - in memory only)
   * Changes persist during session but are lost on page refresh
   */
  createCharacter(character: Partial<Character>): Observable<Character> {
    const newCharacter: Character = {
      id: Date.now(), // Generate temporary ID (negative to avoid conflicts with API)
      name: character.name || '',
      status: character.status || 'unknown',
      species: character.species || '',
      type: character.type || '',
      gender: character.gender || 'unknown',
      origin: character.origin || { name: '', url: '' },
      location: character.location || { name: '', url: '' },
      image: character.image || 'https://via.placeholder.com/300',
      episode: character.episode || [],
      url: '',
      created: new Date().toISOString(),
      isLocallyCreated: true // Mark as locally created
    };

    // Add to local state (memory only, no localStorage)
    const currentCharacters = this.charactersSubject.value;
    this.charactersSubject.next([newCharacter, ...currentCharacters]);

    return of(newCharacter);
  }

  /**
   * Update character (simulated locally - in memory only)
   * Changes persist during session but are lost on page refresh
   */
  updateCharacter(id: number, updates: Partial<Character>): Observable<Character> {
    const currentCharacters = this.charactersSubject.value;
    const index = currentCharacters.findIndex(c => c.id === id);

    if (index !== -1) {
      const updatedCharacter = {
        ...currentCharacters[index],
        ...updates,
        // Mark as edited only if it wasn't locally created
        isLocallyEdited: !currentCharacters[index].isLocallyCreated ? true : currentCharacters[index].isLocallyEdited
      };
      const newCharacters = [...currentCharacters];
      newCharacters[index] = updatedCharacter;
      this.charactersSubject.next(newCharacters);
      return of(updatedCharacter);
    }

    return of({} as Character);
  }

  /**
   * Delete character (simulated locally - in memory only)
   * Changes persist during session but are lost on page refresh
   */
  deleteCharacter(id: number): Observable<void> {
    const currentCharacters = this.charactersSubject.value;
    const filteredCharacters = currentCharacters.filter(c => c.id !== id);
    this.charactersSubject.next(filteredCharacters);
    return of(void 0);
  }

  /**
   * Clear error
   */
  clearError(): void {
    this.errorSubject.next(null);
  }
}
