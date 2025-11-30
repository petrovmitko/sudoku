import { createFeatureSelector, createSelector } from '@ngrx/store';
import { SudokuState } from './sudoku.store';

export const selectSudokuState = createFeatureSelector<SudokuState>('sudoku');

export const selectBoardData = createSelector(selectSudokuState, (state) => state.board || []);

export const selectLoading = createSelector(selectSudokuState, (state) => state.loading);

export const selectStatus = createSelector(selectSudokuState, (state) => state.status);
