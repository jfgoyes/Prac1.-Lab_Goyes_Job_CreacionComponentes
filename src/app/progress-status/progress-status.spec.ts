import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressStatus } from './progress-status';

describe('ProgressStatus', () => {
  let component: ProgressStatus;
  let fixture: ComponentFixture<ProgressStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgressStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
