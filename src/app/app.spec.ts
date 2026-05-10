import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { CART_REPOSITORY } from './sales/domain/repositories/cart.repository';
import { LocalStorageCartRepository } from './sales/infrastructure/persistence/local-storage-cart.repository';
import { PRODUCT_REPOSITORY } from './catalog/domain/repositories/product.repository';
import { InMemoryProductRepository } from './catalog/infrastructure/persistence/in-memory-product.repository';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: CART_REPOSITORY, useClass: LocalStorageCartRepository },
        { provide: PRODUCT_REPOSITORY, useClass: InMemoryProductRepository }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});
