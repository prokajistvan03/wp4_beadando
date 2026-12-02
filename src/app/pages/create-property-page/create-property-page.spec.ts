import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreatePropertyPage } from './create-property-page';

describe('CreatePropertyPage', () => {
  let component: CreatePropertyPage;
  let fixture: ComponentFixture<CreatePropertyPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePropertyPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CreatePropertyPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
