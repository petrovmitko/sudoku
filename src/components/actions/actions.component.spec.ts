import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActionsComponent } from './actions.component';
import { By } from '@angular/platform-browser';
import { Actions } from '../../enums/actions.enum';
import { DifficultyOptions } from '../../enums/difficulty.enum';

describe('ActionsComponent', () => {
  let component: ActionsComponent;
  let fixture: ComponentFixture<ActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActionsComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('statusMessage', 'Test status');
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });
  it('should render number buttons', () => {
    const numberButtons = fixture.debugElement.queryAll(By.css('.num-wrap-btn'));
    expect(numberButtons.length).toBe(9);
  });

  it('should emit number when button clicked', () => {
    spyOn(component.updateActiveNumber, 'emit');
    const numberButton = fixture.debugElement.queryAll(By.css('.num-wrap-btn'))[0];

    numberButton.triggerEventHandler('click', null);

    expect(component.updateActiveNumber.emit).toHaveBeenCalledWith(1);
  });

  it('should render level selection buttons', () => {
    const levelButtons = fixture.debugElement.queryAll(By.css('.level-wrap-btn'));
    expect(levelButtons.length).toBe(3);
    expect(levelButtons[0].nativeElement.textContent).toContain(DifficultyOptions.EASY);
    expect(levelButtons[1].nativeElement.textContent).toContain(DifficultyOptions.MEDIUM);
    expect(levelButtons[2].nativeElement.textContent).toContain(DifficultyOptions.HARD);
  });

  it('should emit level when level button clicked', () => {
    spyOn(component.updateLevel, 'emit');
    const levelButton = fixture.debugElement.queryAll(By.css('.level-wrap-btn'))[1]; // MEDIUM

    levelButton.triggerEventHandler('click', null);

    expect(component.updateLevel.emit).toHaveBeenCalledWith(DifficultyOptions.MEDIUM);
  });

  it('should render action buttons with correct labels', () => {
    const actionButtons = fixture.debugElement.queryAll(By.css('.action-wrap-btn'));

    expect(actionButtons.length).toBe(3);
    expect(actionButtons[0].nativeElement.textContent).toContain(Actions.VALIDATE);
    expect(actionButtons[1].nativeElement.textContent).toContain(Actions.SOLVE);
    expect(actionButtons[2].nativeElement.textContent).toContain(Actions.NEW);
  });

  it('should emit validate action when validate button clicked', () => {
    spyOn(component.validate, 'emit');
    const validateButton = fixture.debugElement.queryAll(By.css('.action-wrap-btn'))[0];

    validateButton.triggerEventHandler('click', null);

    expect(component.validate.emit).toHaveBeenCalledWith(Actions.VALIDATE);
  });

  it('should emit solve action when solve button clicked', () => {
    spyOn(component.solve, 'emit');
    const solveButton = fixture.debugElement.queryAll(By.css('.action-wrap-btn'))[1];

    solveButton.triggerEventHandler('click', null);

    expect(component.solve.emit).toHaveBeenCalledWith(Actions.SOLVE);
  });

  it('should emit newGame action when new game button clicked', () => {
    spyOn(component.newGame, 'emit');
    const newGameButton = fixture.debugElement.queryAll(By.css('.action-wrap-btn'))[2];

    newGameButton.triggerEventHandler('click', null);

    expect(component.newGame.emit).toHaveBeenCalledWith(Actions.NEW);
  });

  it('should display status message', () => {
    const statusElement = fixture.debugElement.query(By.css('.info-msg'));
    expect(statusElement.nativeElement.textContent).toContain('Test status');
  });
  it('should apply active class when level is selected', () => {
    fixture.componentRef.setInput('selectedActiveLevel', DifficultyOptions.MEDIUM);
    fixture.detectChanges();

    const levelButtons = fixture.debugElement.queryAll(By.css('.level-wrap-btn'));
    const mediumButton = levelButtons[1];

    expect(mediumButton.nativeElement.classList.contains('active')).toBe(true);
  });

  it('should handle keyboard number input', () => {
    spyOn(component, 'setActiveNum');

    const event = new KeyboardEvent('keydown', { key: '5' });
    window.dispatchEvent(event);

    expect(component.setActiveNum).toHaveBeenCalledWith(5);
  });
});
