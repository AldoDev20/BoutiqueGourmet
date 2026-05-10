import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductListComponent } from './product-list';
import { PRODUCT_REPOSITORY } from '../../domain/repositories/product.repository';
import { InMemoryProductRepository } from '../../infrastructure/persistence/in-memory-product.repository';
import { CART_REPOSITORY } from '../../../sales/domain/repositories/cart.repository';
import { LocalStorageCartRepository } from '../../../sales/infrastructure/persistence/local-storage-cart.repository';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListComponent],
      providers: [
        provideRouter([]),
        { provide: PRODUCT_REPOSITORY, useClass: InMemoryProductRepository },
        { provide: CART_REPOSITORY, useClass: LocalStorageCartRepository }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
