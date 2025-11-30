import { createAction, props } from '@ngrx/store';
import { Board, Difficulty } from '../types/sudoku.types';

export const getBoardData = createAction(
  '[Sudoku] Get Board Data',
  props<{ difficulty: Difficulty }>(),
);

export const setBoardData = createAction('[Sudoku] Set Board Data', props<{ data: Board }>());

export const solveBoard = createAction('[Sudoku] Solve Board', props<{ data: Board }>());

export const validateBoard = createAction('[Sudoku] Validate Board', props<{ data: Board }>());

export const updateStatus = createAction(
  '[Sudoku] Update Board Status',
  props<{ status: string }>(),
);

export const showErrorMessage = createAction('[Sudoku] Show Error Message');
