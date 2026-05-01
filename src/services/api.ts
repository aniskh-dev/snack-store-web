import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  limit, 
  where,
  serverTimestamp,
  getDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import { Product, Order, Transaction, OperationType, OrderStatus } from '../types';

const PRODUCTS_COL = 'products';
const ORDERS_COL = 'orders';
const TRANSACTIONS_COL = 'transactions';

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  console.error(`Firestore Error during ${operationType} on ${path}:`, error);
  throw error;
}

export const ProductService = {
  async getAll() {
    try {
      const q = query(collection(db, PRODUCTS_COL), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, PRODUCTS_COL);
      return [];
    }
  },

  async add(product: Omit<Product, 'id'>) {
    try {
      const docRef = await addDoc(collection(db, PRODUCTS_COL), {
        ...product,
        createdAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, PRODUCTS_COL);
    }
  },

  async update(id: string, product: Partial<Product>) {
    try {
      await updateDoc(doc(db, PRODUCTS_COL, id), product);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${PRODUCTS_COL}/${id}`);
    }
  },

  async delete(id: string) {
    try {
      await deleteDoc(doc(db, PRODUCTS_COL, id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${PRODUCTS_COL}/${id}`);
    }
  }
};

export const OrderService = {
  async create(order: Omit<Order, 'id' | 'status' | 'createdAt'>) {
    try {
      const docRef = await addDoc(collection(db, ORDERS_COL), {
        ...order,
        status: 'Pending',
        createdAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, ORDERS_COL);
    }
  },

  async getAll() {
    try {
      const q = query(collection(db, ORDERS_COL), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, ORDERS_COL);
      return [];
    }
  },

  async updateStatus(id: string, status: OrderStatus) {
    try {
      const orderRef = doc(db, ORDERS_COL, id);
      const updateData: any = { status };
      
      if (status === 'Confirmed') {
        updateData.confirmedAt = serverTimestamp();
        
        // Record transaction
        const orderSnap = await getDoc(orderRef);
        if (orderSnap.exists()) {
          const orderData = orderSnap.data() as Order;
          const totalCost = orderData.items.reduce((sum, item) => sum + (item.cost * item.quantity), 0);
          const totalRevenue = orderData.totalAmount;
          
          await addDoc(collection(db, TRANSACTIONS_COL), {
            orderId: id,
            totalRevenue,
            totalCost,
            totalProfit: totalRevenue - totalCost,
            createdAt: serverTimestamp()
          });
        }
      }
      
      await updateDoc(orderRef, updateData);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${ORDERS_COL}/${id}`);
    }
  }
};

export const TransactionService = {
  async getAll() {
    try {
      const q = query(collection(db, TRANSACTIONS_COL), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, TRANSACTIONS_COL);
      return [];
    }
  }
};
