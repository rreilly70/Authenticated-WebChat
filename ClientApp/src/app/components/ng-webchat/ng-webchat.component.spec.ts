import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NgWebchatComponent } from './ng-webchat.component';

describe('NgWebchatComponent', () => {
  let component: NgWebchatComponent;
  let fixture: ComponentFixture<NgWebchatComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NgWebchatComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NgWebchatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
