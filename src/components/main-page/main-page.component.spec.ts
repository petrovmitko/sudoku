import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { MainPageComponent } from './main-page.component';
import { BoardComponent } from '../board/board.component';
import { ActionsComponent } from '../actions/actions.component';
import { AsyncPipe } from '@angular/common';
import { DifficultyOptions } from '../../enums/difficulty.enum';
import { getBoardData, solveBoard, validateBoard } from '../../store/sudoku.actions';
import { By } from '@angular/platform-browser';

describe('MainPageComponent', () => {
  let component: MainPageComponent;
  let fixture: ComponentFixture<MainPageComponent>;

  const initialState = {
    sudoku: {
      boardData: [
        [0, 0, 0, 3, 0, 0, 0, 9, 5],
        [0, 0, 0, 1, 0, 9, 0, 0, 8],
        [6, 0, 9, 4, 0, 0, 0, 2, 0],
        [1, 0, 3, 5, 4, 0, 0, 0, 0],
        [5, 4, 0, 0, 9, 0, 0, 3, 6],
        [7, 9, 0, 0, 0, 3, 0, 0, 4],
        [0, 0, 1, 0, 0, 4, 9, 6, 2],
        [8, 0, 2, 9, 0, 5, 3, 0, 0],
        [9, 0, 0, 6, 0, 0, 0, 5, 0],
      ],
      loading: false,
      status: 'Ready to play',
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainPageComponent, BoardComponent, ActionsComponent, AsyncPipe],
      providers: [provideMockStore({ initialState })],
    }).compileComponents();

    fixture = TestBed.createComponent(MainPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });
  it('should initialize with default level', () => {
    expect(component.currentSelectedLevel).toBe(DifficultyOptions.EASY);
  });

  it('should update selected cell', () => {
    const testData = { row: 1, cell: 1 };
    component.updateSelectedCell(testData);
    expect(component.selectedCell()).toEqual(testData);
  });

  it('should dispatch getBoardData on ngOnInit', () => {
  const store = TestBed.inject(MockStore);
  const dispatchSpy = spyOn(store, 'dispatch');
  
  component.ngOnInit();
  
  expect(dispatchSpy).toHaveBeenCalledWith(
    getBoardData({ difficulty: DifficultyOptions.EASY })
  );
});
it('should change level when changeLevel is called', () => {
  component.changeLevel(DifficultyOptions.HARD);
  
  expect(component.currentSelectedLevel).toBe(DifficultyOptions.HARD);
});
  
it('should dispatch validateBoard when validate is called', () => {
  const store = TestBed.inject(MockStore);
  const dispatchSpy = spyOn(store, 'dispatch');
  
  spyOn(component.boardData$, 'pipe').and.returnValue({
    subscribe: (fn: any) => fn(initialState.sudoku.boardData)
  } as any);
  
  component.validate();
  
  expect(dispatchSpy).toHaveBeenCalledWith(
    validateBoard({ data: initialState.sudoku.boardData })
  );
});
it('should dispatch solveBoard when solve is called', () => {
  const store = TestBed.inject(MockStore);
  const dispatchSpy = spyOn(store, 'dispatch');
  
  spyOn(component.boardData$, 'pipe').and.returnValue({
    subscribe: (fn: any) => fn(initialState.sudoku.boardData)
  } as any);
  
  component.solve();
  
  expect(dispatchSpy).toHaveBeenCalledWith(
    solveBoard({ data: initialState.sudoku.boardData })
  );
});
it('should dispatch getBoardData when newGame is called', () => {
  const store = TestBed.inject(MockStore);
  const dispatchSpy = spyOn(store, 'dispatch');
  component.currentSelectedLevel = DifficultyOptions.MEDIUM;
  
  component.newGame();
  
  expect(dispatchSpy).toHaveBeenCalledWith(
    getBoardData({ difficulty: DifficultyOptions.MEDIUM })
  );
});
it('should update board data when changeActiveNumber is called with selected cell', () => {
  const store = TestBed.inject(MockStore);
  const dispatchSpy = spyOn(store, 'dispatch');
  component.selectedCell.set({ row: 1, cell: 2 });
  
  spyOn(component.boardData$, 'pipe').and.returnValue({
    subscribe: (fn: any) => fn(initialState.sudoku.boardData)
  } as any);
  
  component.changeActiveNumber(5);
  
  expect(component.selectedNumber()).toBe(5);
  expect(dispatchSpy).toHaveBeenCalled();
});
it('should only update number without dispatch when no cell is selected', () => {
  const store = TestBed.inject(MockStore);
  const dispatchSpy = spyOn(store, 'dispatch');
  component.selectedCell.set({ row: -1, cell: -1 });
  
  component.changeActiveNumber(3);
  
  expect(component.selectedNumber()).toBe(3);
  expect(dispatchSpy).not.toHaveBeenCalled();
});
it('should display loader when loading is true', () => {
  const store = TestBed.inject(MockStore);
  store.setState({
    sudoku: {
      ...initialState.sudoku,
      loading: true
    }
  });
  fixture.detectChanges();
  
  const loader = fixture.debugElement.query(By.css('.loader'));
  const board = fixture.debugElement.query(By.css('app-board'));
  
  expect(loader).toBeTruthy();
  expect(board).toBeFalsy();
});
it('should display board when loading is false', () => {
  const loader = fixture.debugElement.query(By.css('.loader'));
  const board = fixture.debugElement.query(By.css('app-board'));
  
  expect(loader).toBeFalsy();
  expect(board).toBeTruthy();
});
});
