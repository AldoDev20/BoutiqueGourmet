import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../../sales/application/services/cart.service';
import { CatalogService } from '../../application/services/catalog.service';
import { TranslationService } from '../../../shared/services/translation.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrls: []
})
export class ProductDetailComponent implements OnInit {
  public cartService = inject(CartService);
  public catalogService = inject(CatalogService);
  public translationService = inject(TranslationService);
  private route = inject(ActivatedRoute);

  public isAdded = false;

  public addToCart(product: any): void {
    this.cartService.addToCart(product);
    this.isAdded = true;
    setTimeout(() => {
      this.isAdded = false;
    }, 2000);
  }

  ngOnInit(): void {
    // Read the 'id' parameter from route and select product dynamically
    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (idStr) {
        const id = parseInt(idStr, 10);
        this.catalogService.selectProduct(id);
      }
    });
  }
}
