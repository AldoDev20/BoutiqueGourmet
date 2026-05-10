import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, throwError, of, forkJoin, catchError, map } from 'rxjs';
import { CUSTOMER_REPOSITORY } from '../../domain/repositories/customer.repository';
import { Customer, Address } from '../../domain/models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private customerRepository = inject(CUSTOMER_REPOSITORY);
  private http = inject(HttpClient);

  // Signal for currently active customer profile
  public currentCustomer = signal<Customer | undefined>(undefined);

  constructor() {
    // By default, the customer starts unauthenticated (undefined) so they must log in!
  }

  public loadCustomerProfile(id: number): Observable<Customer> {
    return this.customerRepository.getCustomerProfile(id).pipe(
      tap({
        next: (profile) => this.currentCustomer.set(profile),
        error: (err) => {
          console.error(`Failed to load profile for user ID ${id} from real API:`, err);
          this.currentCustomer.set(undefined);
        }
      })
    );
  }

  public registerCustomer(customer: Omit<Customer, 'id'>): Observable<Customer> {
    return this.customerRepository.registerCustomer(customer).pipe(
      tap((newCustomer) => {
        this.currentCustomer.set(newCustomer);
        this.saveAccountMapping(newCustomer.email, newCustomer.id);
      })
    );
  }

  public login(email: string, password: string): Observable<Customer> {
    return this.customerRepository.searchCustomer(email, password).pipe(
      tap((profile) => {
        this.currentCustomer.set(profile);
        this.saveAccountMapping(profile.email, profile.id);
      })
    );
  }

  public saveAccountMapping(email: string, id: number): void {
    try {
      const key = 'boutique_gourmet_accounts';
      const mapping = JSON.parse(localStorage.getItem(key) || '{}');
      mapping[email.toLowerCase().trim()] = id;
      localStorage.setItem(key, JSON.stringify(mapping));
    } catch (e) {
      console.error('Failed to save account mapping:', e);
    }
  }

  public getCustomerIdByEmail(email: string): Observable<number | null> {
    const emailLower = email.toLowerCase().trim();
    
    // 1. Try local storage first
    try {
      const key = 'boutique_gourmet_accounts';
      const mapping = JSON.parse(localStorage.getItem(key) || '{}');
      
      // Prepopulate defaults if empty
      if (Object.keys(mapping).length === 0) {
        mapping['juan.perez@example.com'] = 15;
        mapping['juanperez@gmail.com'] = 15;
        mapping['aldo15@test.com'] = 15;
        mapping['aldo@test.com'] = 15;
        localStorage.setItem(key, JSON.stringify(mapping));
      }

      const foundId = mapping[emailLower];
      if (foundId) {
        return of(Number(foundId));
      }
    } catch (e) {
      console.error('Failed to parse account mapping:', e);
    }

    // 2. Local storage missed. Let's try listing all customers via GET /api/customers (if the endpoint lists all)
    return this.http.get<any[]>('/api/customers').pipe(
      map(customers => {
        if (Array.isArray(customers)) {
          const found = customers.find(c => c && c.email && c.email.toLowerCase().trim() === emailLower);
          if (found) {
            this.saveAccountMapping(found.email, found.id);
            return found.id;
          }
        }
        return null;
      }),
      catchError(() => {
        // 3. List failed or redirected. Let's scan IDs 1 to 50 in parallel to find the matching email
        const scanRequests = Array.from({ length: 50 }, (_, i) => i + 1).map(id => 
          this.customerRepository.getCustomerProfile(id).pipe(
            catchError(() => of(null))
          )
        );

        return forkJoin(scanRequests).pipe(
          map(profiles => {
            const found = profiles.find(p => p && p.email && p.email.toLowerCase().trim() === emailLower);
            if (found) {
              this.saveAccountMapping(found.email, found.id);
              return found.id;
            }
            return null;
          })
        );
      })
    );
  }

  public addAddress(address: Address): Observable<Address> {
    const customer = this.currentCustomer();
    if (!customer) {
      return throwError(() => new Error('No active customer session.'));
    }

    return this.customerRepository.addAddress(customer.id, address).pipe(
      tap((newAddress) => {
        this.currentCustomer.update(c => {
          if (!c) return c;
          const addresses = c.addresses ? [...c.addresses, newAddress] : [newAddress];
          return { ...c, addresses };
        });
      })
    );
  }

  public logout(): void {
    this.currentCustomer.set(undefined);
  }
}
