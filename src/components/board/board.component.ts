import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, output } from '@angular/core';
import { Board } from '../../types/sudoku.types';

@Component({
  selector: 'app-board',
  imports: [CommonModule],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardComponent {
  data = input.required<Board | null>();
  selectedCellData = input.required<{ row: number; cell: number }>();

  updateSelectedCell = output<{ row: number; cell: number }>();

  selectCell(xIndex: number, yIndex: number, isTaken: boolean): void {
    if (isTaken) return;
    this.updateSelectedCell.emit({ row: xIndex, cell: yIndex });
  }
}
