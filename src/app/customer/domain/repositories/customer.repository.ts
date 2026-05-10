import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Customer, Address } from '../models/customer.model';

export interface CustomerRepository {
  getCustomerProfile(id: number): Observable<Customer>;
  registerCustomer(customer: Omit<Customer, 'id'>): Observable<Customer>;
  addAddress(customerId: number, address: Address): Observable<Address>;
  searchCustomer(email: string, password: string): Observable<Customer>;
}

export const CUSTOMER_REPOSITORY = new InjectionToken<CustomerRepository>('CustomerRepository');
