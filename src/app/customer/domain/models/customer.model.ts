export interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  documentNumber?: string;
  phone?: string;
  pictureUrl?: string;
  createdAt?: string;
  addresses?: Address[];
  purchases?: any[];
}

export interface Address {
  id?: number;
  street: string;
  city: string;
  state?: string;
  country: string;
  zipCode?: string;
  isDefault?: boolean;
}
