import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ProfileComponent } from './profile';
import { CUSTOMER_REPOSITORY } from '../../domain/repositories/customer.repository';
import { of } from 'rxjs';

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;

  const mockCustomerRepository = {
    getCustomerProfile: () => of({
      id: 15,
      firstName: 'Aldo',
      lastName: 'Dev',
      email: 'aldo@test.com',
      addresses: []
    }),
    registerCustomer: () => of({}),
    addAddress: () => of({})
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileComponent],
      providers: [
        provideHttpClient(),
        { provide: CUSTOMER_REPOSITORY, useValue: mockCustomerRepository }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
