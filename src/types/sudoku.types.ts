import { DifficultyOptions } from '../enums/difficulty.enum';
import { Status } from '../enums/status.enum';

export type Difficulty = DifficultyOptions.EASY | DifficultyOptions.MEDIUM | DifficultyOptions.HARD;
export type Board = Array<number[]>;

export type SolveResponse = {
  difficulty: Difficulty;
  solution: Board;
  status: Status.SOLVED | Status.BROKEN | Status.UNSOLVABLE;
};
export type ValidateResponse = {
  status: Status.SOLVED | Status.BROKEN;
};

export type BoardData = {
  board: Board;
};
