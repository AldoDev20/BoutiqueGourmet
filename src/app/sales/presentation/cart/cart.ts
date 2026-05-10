import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../application/services/cart.service';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../../shared/services/translation.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: []
})
export class CartComponent {
  public cartService = inject(CartService);
  public translationService = inject(TranslationService);
}
