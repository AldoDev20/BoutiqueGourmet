import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { CART_REPOSITORY } from './sales/domain/repositories/cart.repository';
import { LocalStorageCartRepository } from './sales/infrastructure/persistence/local-storage-cart.repository';
import { PRODUCT_REPOSITORY } from './catalog/domain/repositories/product.repository';
import { HttpProductRepository } from './catalog/infrastructure/persistence/http-product.repository';
import { CUSTOMER_REPOSITORY } from './customer/domain/repositories/customer.repository';
import { HttpCustomerRepository } from './customer/infrastructure/persistence/http-customer.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: CART_REPOSITORY, useClass: LocalStorageCartRepository },
    { provide: PRODUCT_REPOSITORY, useClass: HttpProductRepository },
    { provide: CUSTOMER_REPOSITORY, useClass: HttpCustomerRepository }
  ]
};
