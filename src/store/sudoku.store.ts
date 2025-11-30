import { sudokuReducer } from './sudoku.reducers';
import { SudokuEffects } from './sudoku.effects';
import { Board } from '../types/sudoku.types';

export const reducers = {
  sudoku: sudokuReducer,
};

export const effects = [SudokuEffects];

export interface SudokuState {
  board: Board;
  loading: boolean;
  status: string;
}

export const initialState: SudokuState = {
  board: [],
  loading: false,
  status: '',
};
