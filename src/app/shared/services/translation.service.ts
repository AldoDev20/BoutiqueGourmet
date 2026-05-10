import { Injectable, signal, computed } from '@angular/core';

type Lang = 'es' | 'en';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  // Signal of current language
  public currentLang = signal<Lang>('es');

  // Available translations dictionaries
  private readonly translations: Record<Lang, Record<string, string>> = {
    es: {
      'nav.shop_all': 'Comprar Todo',
      'nav.coffee': 'Café',
      'nav.chocolate': 'Chocolate',
      'nav.pisco': 'Pisco',
      'nav.our_story': 'Nuestra Historia',
      'nav.cart': 'Carrito',
      'nav.profile': 'Mi Perfil',
      'hero.title': 'Herencia Peruana, Curada Globalmente',
      'hero.subtitle': 'Explore nuestra colección exclusiva de tesoros de especialidad directamente desde los valles de Cusco y Piura.',
      'filter.title': 'Filtrar',
      'filter.category': 'Categoría',
      'filter.category.coffee': 'Premium',
      'filter.category.chocolate': 'Chocolate',
      'filter.category.pisco': 'Pisco Premium',
      'product.low_stock': 'Stock Bajo',
      'product.add_to_cart': 'Añadir al Carrito',
      'product.load_more': 'Cargar Más Tesoros',
      'product.producer_story': 'Historia del Productor',
      'product.loading': 'Cargando producto gourmet...',
      'cart.title': 'Tu Carrito',
      'cart.empty': 'Tu carrito está vacío',
      'cart.empty_desc': 'Explora nuestra tienda y añade exquisitos tesoros gourmet.',
      'cart.subtotal': 'Subtotal',
      'cart.shipping': 'Envío',
      'cart.total': 'Total',
      'cart.checkout': 'Proceder al Pago',
      'checkout.title': 'Finalizar Compra',
      'checkout.shipping_info': 'Dirección de Envío',
      'checkout.shipping_desc': 'Seleccione dónde desea recibir su selección artesanal.',
      'checkout.street': 'Dirección / Calle',
      'checkout.city': 'Ciudad',
      'checkout.state': 'Región / Estado',
      'checkout.zip': 'Código Postal',
      'checkout.payment_method': 'Método de Pago',
      'checkout.card_number': 'Número de Tarjeta',
      'checkout.expiry': 'Vencimiento',
      'checkout.pay_now': 'Pagar Ahora',
      'checkout.summary': 'Resumen del Pedido',
      'checkout.add_new': 'Añadir nueva dirección',
      'checkout.continue': 'Continuar al Pago',
      'checkout.step_ship': 'Envío',
      'checkout.step_pay': 'Pago',
      'checkout.step_rev': 'Revisión',
      'success.thank_you': '¡Gracias por tu compra!',
      'success.message': 'Tu pedido ha sido procesado exitosamente y está en camino a tu destino gourmet.',
      'success.back_to_shop': 'Volver a la Tienda',
      'profile.title': 'Mi Perfil',
      'profile.buyer': 'Comprador Gourmet',
      'profile.member_since': 'Miembro desde',
      'profile.orders': 'Historial de Compras',
      'profile.order_id': 'Pedido #',
      'profile.no_orders': 'Aún no has realizado compras.',
      'footer.tagline': 'Herencia Peruana, Curada Globalmente.',
      'login.welcome': 'Bienvenido a la Experiencia Gourmet',
      'login.email': 'Correo Electrónico',
      'login.password': 'Contraseña',
      'login.forgot_password': '¿Olvidaste tu contraseña?',
      'login.remember_me': 'Recordar mi sesión',
      'login.submit': 'Iniciar Sesión',
      'login.or_continue': 'o continuar con',
      'login.no_account': '¿No tienes una cuenta?',
      'login.register_now': 'Regístrate ahora',
      'login.copyright': '© 2024 BoutiqueGourmet. Herencia Peruana, Curada Globalmente.',
      'register.title': 'Únete a la herencia artesanal',
      'register.fullName': 'Nombre completo',
      'register.fullNamePlaceholder': 'Ej. Javier De La Riva',
      'register.email': 'Correo electrónico',
      'register.password': 'Contraseña',
      'register.confirmPassword': 'Confirmar contraseña',
      'register.submit': 'Crear Cuenta',
      'register.haveAccount': '¿Ya tengo una cuenta?',
      'register.loginNow': 'Iniciar sesión',
      'register.privacy': 'Privacidad',
      'register.terms': 'Términos'
    },
    en: {
      'nav.shop_all': 'Shop All',
      'nav.coffee': 'Coffee',
      'nav.chocolate': 'Chocolate',
      'nav.pisco': 'Pisco',
      'nav.our_story': 'Our Story',
      'nav.cart': 'Cart',
      'nav.profile': 'My Profile',
      'hero.title': 'Peruvian Heritage, Globally Curated',
      'hero.subtitle': 'Explore our exclusive collection of specialty treasures directly from the valleys of Cusco and Piura.',
      'filter.title': 'Filter',
      'filter.category': 'Category',
      'filter.category.coffee': 'Premium',
      'filter.category.chocolate': 'Chocolate',
      'filter.category.pisco': 'Premium Pisco',
      'product.low_stock': 'Low Stock',
      'product.add_to_cart': 'Add to Cart',
      'product.load_more': 'Load More Treasures',
      'product.producer_story': 'Producer Story',
      'product.loading': 'Loading gourmet product...',
      'cart.title': 'Your Cart',
      'cart.empty': 'Your cart is empty',
      'cart.empty_desc': 'Explore our shop and add exquisite gourmet treasures.',
      'cart.subtotal': 'Subtotal',
      'cart.shipping': 'Shipping',
      'cart.total': 'Total',
      'cart.checkout': 'Proceed to Checkout',
      'text_on-surface-variant': 'Welcome to the Gourmet Experience',
      'checkout.title': 'Checkout',
      'checkout.shipping_info': 'Shipping Address',
      'checkout.shipping_desc': 'Select where you would like to receive your artisanal selection.',
      'checkout.street': 'Street Address',
      'checkout.city': 'City',
      'checkout.state': 'State / Province',
      'checkout.zip': 'Zip Code',
      'checkout.payment_method': 'Payment Method',
      'checkout.card_number': 'Card Number',
      'checkout.expiry': 'Expiry',
      'checkout.pay_now': 'Pay Now',
      'checkout.summary': 'Order Summary',
      'checkout.add_new': 'Add new address',
      'checkout.continue': 'Continue to Payment',
      'checkout.step_ship': 'Shipping',
      'checkout.step_pay': 'Payment',
      'checkout.step_rev': 'Review',
      'success.thank_you': 'Thank You for Your Purchase!',
      'success.message': 'Your order has been successfully processed and is on its way to your gourmet destination.',
      'success.back_to_shop': 'Back to Shop',
      'profile.title': 'My Profile',
      'profile.buyer': 'Gourmet Explorer',
      'profile.member_since': 'Member since',
      'profile.orders': 'Purchase History',
      'profile.order_id': 'Order #',
      'profile.no_orders': 'You have not made any purchases yet.',
      'footer.tagline': 'Peruvian Heritage, Globally Curated.',
      'login.welcome': 'Welcome to the Gourmet Experience',
      'login.email': 'Email Address',
      'login.password': 'Password',
      'login.forgot_password': 'Forgot your password?',
      'login.remember_me': 'Remember my session',
      'login.submit': 'Sign In',
      'login.or_continue': 'or continue with',
      'login.no_account': 'Don\'t have an account?',
      'login.register_now': 'Register now',
      'login.copyright': '© 2024 BoutiqueGourmet. Peruvian Heritage, Globally Curated.',
      'register.title': 'Join the artisanal heritage',
      'register.fullName': 'Full Name',
      'register.fullNamePlaceholder': 'e.g. Javier De La Riva',
      'register.email': 'Email Address',
      'register.password': 'Password',
      'register.confirmPassword': 'Confirm Password',
      'register.submit': 'Create Account',
      'register.haveAccount': 'Already have an account?',
      'register.loginNow': 'Sign in',
      'register.privacy': 'Privacy',
      'register.terms': 'Terms'
    }
  };

  constructor() {
    this.detectLanguage();
  }

  private detectLanguage(): void {
    if (typeof navigator !== 'undefined') {
      const browserLang = navigator.language || (navigator as any).userLanguage || 'es';
      const isEnglish = browserLang.toLowerCase().startsWith('en');
      this.currentLang.set(isEnglish ? 'en' : 'es');
    }
  }

  public t(key: string): string {
    const lang = this.currentLang();
    return this.translations[lang][key] || key;
  }

  public setLanguage(lang: Lang): void {
    this.currentLang.set(lang);
  }
}
