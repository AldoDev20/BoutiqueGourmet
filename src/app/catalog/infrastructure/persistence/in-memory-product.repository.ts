import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { Product } from '../../domain/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class InMemoryProductRepository implements ProductRepository {
  private products: Product[] = [
    {
      id: 1,
      name: 'Gran Blanco Piura',
      sku: 'CHO-001',
      price: 18.50,
      stock: 50,
      min_stock: 10,
      category: { name: 'Chocolate' },
      producer: {
        name: 'Don Mateo Quispe',
        bio: 'Tercera generación de caficultores, pionero en técnicas de fermentación anaeróbica en la región de Calca.'
      },
      images: [{ url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBYp8IhGWtmJL0aVb0jKGpkPX5f_cqlQEjxzV-A8-hthoZpES-QpX7QNOQ_vRpsaqllov8HY44LQ00AZ0fG9Lx_pufbIay5H7zl-_aY9e74E3_6fJYdpOFkZ5zm_BqmAmg6XJQ9r11i2IUExdFZ1eBNTdSz1VoXJx2cnOL-SU-5CfeO0bZYdds3by1zMHq3YMgHMOD5ncdagpQyIu-V1Weyso44OSk9IIQAyzyeCzRQnA4j_dAp6omDWwI5GaqW3b3wBLTku_SY44' }],
      description: 'Chocolate de aroma intenso con notas cítricas y a frutos secos, elaborado con cacao blanco de Piura.'
    },
    {
      id: 2,
      name: 'Gesha Ancestral',
      sku: 'COF-001',
      price: 45.00,
      stock: 5,
      min_stock: 10,
      category: { name: 'Café' },
      producer: {
        name: 'Don Mateo Quispe',
        bio: 'Tercera generación de caficultores, pionero en técnicas de fermentación anaeróbica en la región de Calca.'
      },
      images: [{ url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeUy_9IYX0AEiDqx-dqpRvkOpELAZd-FYAOxnFGT4PLUIg1wmrHrf2jVOTUVODDwQtelLQihInPtxBUHoTvBegvxdw50X-I-V7QKQQCT37K4BkqichxGp00g5bMOVKc-G9Fe1M_WxqswUVh5ifBXFdr47GE2tHqrxhbdCkrjrw009V9Ywrjg1PhchKM-D7mkqSYnjzcehJV6v8M-5L74giqgz8rRSAUkCIyU2SUeLJjvnltMWpvxC1ctLc3LHOn95NKLOefvFG3Hg' }],
      description: 'Café Geisha de especialidad con notas florales a jazmín y melocotón, cultivado en las alturas de Cusco.'
    },
    {
      id: 3,
      name: 'Pisco Acholado Reserva',
      sku: 'PIS-001',
      price: 62.00,
      stock: 120,
      min_stock: 5,
      category: { name: 'Pisco' },
      producer: {
        name: 'Hacienda El Caravedo',
        bio: 'Productor artesanal líder del Valle de Ica, manteniendo técnicas tradicionales desde 1684.'
      },
      images: [{ url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAE6sAu645Xtwu1H0KjZFnL9ghH-kEyLRY9_-bPhn09FeozZWRpSBHKLPhcZw_wNYVzXq7ORkCYIfwAfDEq-_6jGfQx2zxPaJeIh5u-ZVnp_Ur4Jh-Nt2LyDxHoD9ftIvtXzE86n0TQ7t4aUOiHZkITs5MwLoGIqhKT_eRej4JubMQ-BEkh05h3OZCzH2lqRRLsBExI8J3a03Wk59ekdon5-yuuEx8IJxe-oDMlLVF7LZAqqltlCfyoI9BIrUl1voUmb_UtvIUrW7U' }],
      description: 'Pisco acholado premium, blend de uvas quebranta e italia, destilado artesanalmente.'
    }
  ];

  public getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  public getProductById(id: number): Observable<Product> {
    const found = this.products.find(p => p.id === id);
    return found ? of(found) : throwError(() => new Error('Product not found'));
  }
}
