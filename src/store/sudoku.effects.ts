import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError, mergeMap, tap } from 'rxjs/operators';
import * as actions from './sudoku.actions';
import { SudokuHttpService } from '../services/http.service';
import { NotificationService } from '../services/notifications.service';

@Injectable()
export class SudokuEffects {
  private actions$ = inject(Actions);
  private httpService = inject(SudokuHttpService);
  private notificationService = inject(NotificationService);

  loadBoard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.getBoardData),
      mergeMap(({ difficulty }) =>
        this.httpService.loadBoard(difficulty).pipe(
          map((board) => actions.setBoardData({ data: board.board })),
          catchError(() => of(actions.showErrorMessage())),
        ),
      ),
    ),
  );

  solveBoard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.solveBoard),
      mergeMap(({ data }) =>
        this.httpService.solve(data).pipe(
          mergeMap((board) => [
            actions.setBoardData({ data: board.solution }),
            actions.updateStatus({ status: board.status }),
          ]),
          catchError(() => of(actions.showErrorMessage())),
        ),
      ),
    ),
  );

  validateBoard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.validateBoard),
      mergeMap(({ data }) =>
        this.httpService.validate(data).pipe(
          mergeMap((board) => [actions.updateStatus({ status: board.status })]),
          catchError(() => of(actions.showErrorMessage())),
        ),
      ),
    ),
  );

  showErrorMessage$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(actions.showErrorMessage),
        tap(() => {
          this.notificationService.error('Something went wrong!');
        }),
      ),
    { dispatch: false },
  );
}
