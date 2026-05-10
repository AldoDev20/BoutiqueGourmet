import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer, Address } from '../../domain/models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class HttpCustomerRepository implements CustomerRepository {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/customers';

  private mapCustomer(c: any): Customer {
    if (!c) return c;
    return {
      ...c,
      pictureUrl: c.pictureUrl !== undefined ? c.pictureUrl : c.picture_url
    };
  }

  public getCustomerProfile(id: number): Observable<Customer> {
    return this.http.get<any>(`${this.baseUrl}/${id}`).pipe(
      map(c => this.mapCustomer(c))
    );
  }

  public registerCustomer(customer: Omit<Customer, 'id'>): Observable<Customer> {
    return this.http.post<any>(this.baseUrl, customer).pipe(
      map(c => this.mapCustomer(c))
    );
  }

  public addAddress(customerId: number, address: Address): Observable<Address> {
    return this.http.post<Address>(`${this.baseUrl}/${customerId}/addresses`, address);
  }

  public searchCustomer(email: string, password: string): Observable<Customer> {
    return this.http.get<any>(`${this.baseUrl}/search`, {
      params: { email, password }
    }).pipe(
      map(c => this.mapCustomer(c))
    );
  }
}
