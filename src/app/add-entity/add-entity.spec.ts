import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEntity } from './add-entity';

describe('AddEntity', () => {
  let component: AddEntity;
  let fixture: ComponentFixture<AddEntity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEntity]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEntity);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
