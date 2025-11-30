import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Difficulty,
  Board,
  SolveResponse,
  ValidateResponse,
  BoardData,
} from '../types/sudoku.types';
import { DifficultyOptions } from '../enums/difficulty.enum';
import { apiConfig } from '../app/config/api.config';

@Injectable({
  providedIn: 'root',
})
export class SudokuHttpService {
  private readonly baseUrl = apiConfig.baseUrl;
  private readonly contentType = 'application/x-www-form-urlencoded';

  constructor(private http: HttpClient) {}

  loadBoard(difficulty: Difficulty = DifficultyOptions.EASY): Observable<BoardData> {
    return this.http.get<BoardData>(`${this.baseUrl}/board?difficulty=${difficulty}`);
  }

  validate(board: Board): Observable<ValidateResponse> {
    const body = this.encodeBoard(board);
    return this.http.post<ValidateResponse>(`${this.baseUrl}/validate`, body, {
      headers: { 'Content-Type': this.contentType },
    });
  }

  solve(board: Board): Observable<SolveResponse> {
    const body = this.encodeBoard(board);
    return this.http.post<SolveResponse>(`${this.baseUrl}/solve`, body, {
      headers: { 'Content-Type': this.contentType },
    });
  }

  private encodeBoard(board: Board): URLSearchParams {
    const params = new URLSearchParams();
    params.append('board', JSON.stringify(board));
    return params;
  }
}
