import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditPropertyPage } from './edit-property-page';

describe('EditPropertyPage', () => {
  let component: EditPropertyPage;
  let fixture: ComponentFixture<EditPropertyPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPropertyPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EditPropertyPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
