import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurStoryComponent } from './our-story';

describe('OurStoryComponent', () => {
  let component: OurStoryComponent;
  let fixture: ComponentFixture<OurStoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurStoryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OurStoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
