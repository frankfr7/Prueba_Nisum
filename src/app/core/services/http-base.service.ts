import { HttpClient, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * Base HTTP Service - Implements Repository Pattern
 * Provides common HTTP operations for all services
 */
export abstract class HttpBaseService<T> {
  protected http = inject(HttpClient);
  protected abstract apiUrl: string;

  /**
   * GET request
   */
  protected get<R = T>(endpoint: string = '', params?: HttpParams): Observable<R> {
    return this.http.get<R>(`${this.apiUrl}${endpoint}`, { params });
  }

  /**
   * POST request
   */
  protected post<R = T>(endpoint: string = '', body: Partial<T>): Observable<R> {
    return this.http.post<R>(`${this.apiUrl}${endpoint}`, body);
  }

  /**
   * PUT request
   */
  protected put<R = T>(endpoint: string = '', body: Partial<T>): Observable<R> {
    return this.http.put<R>(`${this.apiUrl}${endpoint}`, body);
  }

  /**
   * DELETE request
   */
  protected delete<R = void>(endpoint: string = ''): Observable<R> {
    return this.http.delete<R>(`${this.apiUrl}${endpoint}`);
  }

  /**
   * Build HTTP params from object
   */
  protected buildParams(params: Record<string, any>): HttpParams {
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        httpParams = httpParams.set(key, params[key].toString());
      }
    });
    return httpParams;
  }
}
