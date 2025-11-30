import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { BoardComponent } from '../board/board.component';
import { Store } from '@ngrx/store';
import { selectBoardData, selectLoading, selectStatus } from '../../store/sudoku.selectors';
import { getBoardData, setBoardData, solveBoard, validateBoard } from '../../store/sudoku.actions';
import { DifficultyOptions } from '../../enums/difficulty.enum';
import { AsyncPipe } from '@angular/common';
import { Observable, take } from 'rxjs';
import { Board, Difficulty } from '../../types/sudoku.types';
import { ActionsComponent } from '../actions/actions.component';

@Component({
  selector: 'app-main-page',
  imports: [ActionsComponent, BoardComponent, AsyncPipe],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainPageComponent {
  private store = inject(Store);

  currentSelectedLevel = DifficultyOptions.EASY;
  selectedNumber = signal(0);

  boardData$: Observable<Board> = this.store.select(selectBoardData);
  loading$: Observable<boolean> = this.store.select(selectLoading);
  status$: Observable<string> = this.store.select(selectStatus);

  selectedCell = signal({ row: -1, cell: -1 });

  ngOnInit() {
    this.store.dispatch(getBoardData({ difficulty: this.currentSelectedLevel }));
  }

  changeActiveNumber(num: number): void {
    this.selectedNumber.set(num);

    if (this.selectedCell().row !== -1 && this.selectedCell().cell !== -1) {
      this.boardData$.pipe(take(1)).subscribe((boardData: number[][]) => {
        const updatedData = this.updateBoardData(boardData, num);
        this.store.dispatch(setBoardData({ data: updatedData }));
      });
    }
  }

  updateSelectedCell(data: { row: number; cell: number }): void {
    this.selectedCell.set(data);
  }

  changeLevel(level: Difficulty): void {
    this.currentSelectedLevel = level;
  }

  validate(): void {
    this.boardData$.pipe(take(1)).subscribe((boardData) => {
      this.store.dispatch(validateBoard({ data: boardData }));
    });
  }

  solve(): void {
    this.boardData$.pipe(take(1)).subscribe((boardData) => {
      this.store.dispatch(solveBoard({ data: boardData }));
    });
  }

  newGame(): void {
    this.store.dispatch(getBoardData({ difficulty: this.currentSelectedLevel }));
  }

  updateBoardData(boardData: Board, num: number): Board {
    const updatedData = boardData.map((row) => [...row]);

    const row = updatedData[this.selectedCell().row];
    row[this.selectedCell().cell] = num;
    updatedData[this.selectedCell().row] = row;
    return updatedData;
  }
}
