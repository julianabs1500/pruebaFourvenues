import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNewCardComponent } from './user-new-card.component';

describe('UserNewCardComponent', () => {
  let component: UserNewCardComponent;
  let fixture: ComponentFixture<UserNewCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserNewCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserNewCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
