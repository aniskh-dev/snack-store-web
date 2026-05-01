export type OrderStatus = 'Pending' | 'Out for Delivery' | 'Delivered' | 'Confirmed';

export interface PriceData {
  sellingPrice: number;
  costPrice: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  sizes: {
    S?: PriceData;
    M?: PriceData;
    L?: PriceData;
  };
  imageUrl: string;
  createdAt: any;
}

export interface OrderItem {
  productId: string;
  name: string;
  size: 'S' | 'M' | 'L';
  quantity: number;
  price: number;
  cost: number;
}

export interface Order {
  id: string;
  customerName: string;
  address: string;
  phone: string;
  secondaryPhone?: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: any;
  confirmedAt?: any;
}

export interface Transaction {
  id: string;
  orderId: string;
  totalRevenue: number;
  totalCost: number;
  totalProfit: number;
  createdAt: any;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}
