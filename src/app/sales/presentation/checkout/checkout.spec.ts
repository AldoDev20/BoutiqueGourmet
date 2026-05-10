import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout';
import { CART_REPOSITORY } from '../../domain/repositories/cart.repository';
import { LocalStorageCartRepository } from '../../infrastructure/persistence/local-storage-cart.repository';
import { CUSTOMER_REPOSITORY } from '../../../customer/domain/repositories/customer.repository';
import { of } from 'rxjs';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;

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
      imports: [CheckoutComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        { provide: CART_REPOSITORY, useClass: LocalStorageCartRepository },
        { provide: CUSTOMER_REPOSITORY, useValue: mockCustomerRepository }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
