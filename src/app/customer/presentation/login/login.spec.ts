import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { LoginComponent } from './login';
import { CUSTOMER_REPOSITORY } from '../../domain/repositories/customer.repository';
import { of } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  const mockCustomerRepository = {
    getCustomerProfile: () => of({
      id: 15,
      firstName: 'Aldo',
      lastName: 'Dev',
      email: 'aldo@test.com',
      addresses: []
    }),
    registerCustomer: () => of({}),
    addAddress: () => of({}),
    searchCustomer: () => of({
      id: 15,
      firstName: 'Aldo',
      lastName: 'Dev',
      email: 'aldo@test.com',
      addresses: []
    })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        { provide: CUSTOMER_REPOSITORY, useValue: mockCustomerRepository }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
