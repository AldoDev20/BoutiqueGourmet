import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './shared/components/nav-bar/nav-bar';
import { Footer } from './shared/components/footer/footer';
import { CartComponent } from './sales/presentation/cart/cart';
import { CartService } from './sales/application/services/cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar, Footer, CartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('BoutiqueGourmet');
  public cartService = inject(CartService);
}
