import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileSelectionPageComponent } from './profile-selection-page.component';

describe('ProfileSelectionPageComponent', () => {
  let component: ProfileSelectionPageComponent;
  let fixture: ComponentFixture<ProfileSelectionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileSelectionPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProfileSelectionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
