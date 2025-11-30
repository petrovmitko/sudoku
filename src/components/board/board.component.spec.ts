import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BoardComponent } from './board.component';
import { CommonModule } from '@angular/common';

describe('BoardComponent', () => {
  let component: BoardComponent;
  let fixture: ComponentFixture<BoardComponent>;

  const mockBoard = [
    [0, 0, 0, 3, 0, 0, 0, 9, 5],
    [0, 0, 0, 1, 0, 9, 0, 0, 8],
    [6, 0, 9, 4, 0, 0, 0, 2, 0],
    [1, 0, 3, 5, 4, 0, 0, 0, 0],
    [5, 4, 0, 0, 9, 0, 0, 3, 6],
    [7, 9, 0, 0, 0, 3, 0, 0, 4],
    [0, 0, 1, 0, 0, 4, 9, 6, 2],
    [8, 0, 2, 9, 0, 5, 3, 0, 0],
    [9, 0, 0, 6, 0, 0, 0, 5, 0],
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, BoardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('data', mockBoard);
    fixture.componentRef.setInput('selectedCellData', { row: 0, cell: 2 });
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should render board rows', () => {
    const rows = fixture.debugElement.queryAll(By.css('.frame'));
    expect(rows.length).toBe(9);
  });

  it('should emit cell selection when empty cell is clicked', () => {
    spyOn(component.updateSelectedCell, 'emit');
    const emptyCell = fixture.debugElement.queryAll(By.css('.cell'))[2];

    emptyCell.triggerEventHandler('click', null);

    expect(component.updateSelectedCell.emit).toHaveBeenCalledWith({
      row: 0,
      cell: 2,
    });
  });

  it('should render correct number of cells', () => {
    const cells = fixture.debugElement.queryAll(By.css('.cell'));
    expect(cells.length).toBe(81); // 9x9 board
  });

  it('should display numbers for filled cells', () => {
    const filledCell = fixture.debugElement.queryAll(By.css('.cell'))[3];
    expect(filledCell.nativeElement.textContent.trim()).toBe('3');
  });

  it('should display empty string for zero value cells', () => {
    const emptyCell = fixture.debugElement.queryAll(By.css('.cell'))[0];
    expect(emptyCell.nativeElement.textContent.trim()).toBe('');
  });

  it('should NOT emit event when taken cell is clicked', () => {
    spyOn(component.updateSelectedCell, 'emit');
    const takenCell = fixture.debugElement.queryAll(By.css('.cell'))[3];

    takenCell.triggerEventHandler('click', null);

    expect(component.updateSelectedCell.emit).not.toHaveBeenCalled();
  });

  it('should apply active-cell class to selected cell', () => {
    const activeCells = fixture.debugElement.queryAll(By.css('.active-cell'));
    expect(activeCells.length).toBe(1);

    const activeCell = activeCells[0];
    expect(activeCell.nativeElement.textContent.trim()).toBe('');
  });

  it('should call selectCell method with correct parameters on click', () => {
    spyOn(component, 'selectCell');
    const cell = fixture.debugElement.queryAll(By.css('.cell'))[2];

    cell.triggerEventHandler('click', null);

    expect(component.selectCell).toHaveBeenCalledWith(0, 2, false);
  });

  it('should handle null board data', () => {
    fixture.componentRef.setInput('data', null);
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('.frame'));
    expect(rows.length).toBe(0);
  });

  it('should update when selectedCellData changes', () => {
    fixture.componentRef.setInput('selectedCellData', { row: 1, cell: 1 });
    fixture.detectChanges();

    const activeCells = fixture.debugElement.queryAll(By.css('.active-cell'));
    expect(activeCells.length).toBe(1);
  });
  it('should have cell class on all cells', () => {
    const cells = fixture.debugElement.queryAll(By.css('.cell'));

    expect(cells.length).toBe(81);
    cells.forEach((cell) => {
      expect(cell.nativeElement.classList.contains('cell')).toBe(true);
    });
  });

  it('should handle selectCell method directly', () => {
    spyOn(component.updateSelectedCell, 'emit');

    component.selectCell(2, 3, false);

    expect(component.updateSelectedCell.emit).toHaveBeenCalledWith({
      row: 2,
      cell: 3,
    });
  });
});
