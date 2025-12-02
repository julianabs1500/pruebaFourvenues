import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCreatedIconComponent } from './user-created-icon.component';

describe('UserCreatedIconComponent', () => {
  let component: UserCreatedIconComponent;
  let fixture: ComponentFixture<UserCreatedIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCreatedIconComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserCreatedIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
