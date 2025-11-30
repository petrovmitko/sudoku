import { createReducer, on } from '@ngrx/store';
import * as actions from './sudoku.actions';
import { initialState } from './sudoku.store';

export const sudokuReducer = createReducer(
  initialState,
  on(actions.getBoardData, (state) => ({ ...state, loading: true })),
  on(actions.setBoardData, (state, { data }) => ({ ...state, board: data, loading: false })),
  on(actions.updateStatus, (state, { status }) => ({ ...state, status })),
);
