import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { Difficulty } from '../../types/sudoku.types';
import { DifficultyOptions } from '../../enums/difficulty.enum';
import { Actions } from '../../enums/actions.enum';
@Component({
  selector: 'app-action-component',
  imports: [],
  templateUrl: './actions.component.html',
  styleUrl: './actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActionsComponent {
  selectedActiveLevel = input<DifficultyOptions>();
  statusMessage = input.required<string>();
  activeNumber = input<number>();

  updateActiveNumber = output<number>();
  updateLevel = output<Difficulty>();
  validate = output<Actions.VALIDATE>();
  solve = output<Actions.SOLVE>();
  newGame = output<Actions.NEW>();

  difficultyLevel = DifficultyOptions;
  actionName = Actions;

  numArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  levelData = [DifficultyOptions.EASY, DifficultyOptions.MEDIUM, DifficultyOptions.HARD];

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    const key = event.key;
    if (/^[0-9]$/.test(key)) {
      this.setActiveNum(Number(key));
    }
  }

  setActiveNum(num: number): void {
    this.updateActiveNumber.emit(num);
  }

  setActiveLevel(level: Difficulty): void {
    this.updateLevel.emit(level);
  }

  callValidate(): void {
    this.validate.emit(Actions.VALIDATE);
  }

  callSolve(): void {
    this.solve.emit(Actions.SOLVE);
  }

  callNewGame(): void {
    this.newGame.emit(Actions.NEW);
  }
}
