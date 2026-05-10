import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../../shared/services/translation.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-confirmation.html',
  styleUrls: []
})
export class OrderConfirmationComponent {
  public translationService = inject(TranslationService);

  purchase = {
    id: 'BG-2024-0891',
    date: new Date(),
    total: 111.00
  };
}
