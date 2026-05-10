import { Routes } from '@angular/router';
import { ProductListComponent } from './catalog/presentation/product-list/product-list';
import { ProductDetailComponent } from './catalog/presentation/product-detail/product-detail';
import { CheckoutComponent } from './sales/presentation/checkout/checkout';
import { OrderConfirmationComponent } from './sales/presentation/order-confirmation/order-confirmation';
import { ProfileComponent } from './customer/presentation/profile/profile';
import { LoginComponent } from './customer/presentation/login/login';
import { RegisterComponent } from './customer/presentation/register/register';
import { OurStoryComponent } from './shared/components/our-story/our-story';

export const routes: Routes = [
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },
  { path: 'catalog', component: ProductListComponent },
  { path: 'catalog/:id', component: ProductDetailComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'checkout/success', component: OrderConfirmationComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'our-story', component: OurStoryComponent }
];
