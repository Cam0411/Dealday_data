
export interface Store {
  id: number;
  name: string;
  address: string;
  distance: number;
  phone: string;
  logo: string;
  banner: string;
  rating: number;
  reviewCount: number;
  location?: { lat: number; lng: number };
}

export interface Review {
  id: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  originalPrice: number;
  salePrice: number;
  discountPercent: number;
  store: Store;
  stock: number;
  rating: number;
  reviewCount: number;
  image: string;
  expiryDate: string;
  isHotDeal?: boolean;
  isFastSelling?: boolean;
  description?: string;
  reviews?: Review[];
}

export interface PostAnalytics {
  viewTrend: number[];
  saveTrend: number[];
  followerRatio: number; // percentage
  interactionCount: number;
  totalUsersUsed: number;
}

export interface CommunityPost {
  id: number;
  author: string;
  avatar: string;
  content: string;
  image?: string;
  dealTag?: string;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  views: number;
  time: string;
  analytics?: PostAnalytics;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  addedAt: string;
}

export type MembershipTier = 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  points: number;
  totalPointsEarned: number;
  membershipTier: MembershipTier;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
}

export interface CartHistoryItem {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  pointsDiscount: number;
  pointsUsed: number;
  total: number;
  savedAt: string;
  status: 'saved' | 'converted_to_order' | 'expired';
  expiresAt: string;
}

export type OrderStatus = 'ordered' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface OrderTimeline {
  status: OrderStatus;
  time: string;
  label: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  pointsUsed: number;
  pointsEarned: number;
  deliveryFee: number;
  status: OrderStatus;
  customerPhone: string;
  customerEmail: string;
  pickupTime: {
    date: string;
    slot: string;
  };
  qrCode: string;
  createdAt: string;
  timeline: OrderTimeline[];
  confirmationEmail?: string;
  isSynced?: boolean; // Trạng thái đồng bộ Google Sheets
}

export interface PointTransaction {
  id: string;
  type: 'EARN' | 'REDEEM' | 'EXPIRE';
  amount: number;
  orderId?: string;
  description: string;
  timestamp: string;
}

export interface ShoppingPlan {
  id: string;
  title: string;
  date: string;
  remainingTime: string; // e.g., "12 ngày 07:15:30"
  countdown: string; // e.g., "72:59:59"
  productIcons: string[];
  productCount: number;
  color: string;
}

export interface StoreFavorite {
  id: string;
  storeName: string;
  distance: string;
  productIcons: string[];
  productCount: number;
  countdown?: string;
  color: string;
}

export type Page = 
  | 'login'
  | 'home' 
  | 'products' 
  | 'shopping' 
  | 'community' 
  | 'profile' 
  | 'product-detail' 
  | 'cart-history' 
  | 'points-history' 
  | 'search' 
  | 'saved' 
  | 'explore-map' 
  | 'post-detail'
  | 'favorite-stores'
  | 'shopping-plans'
  | 'store-detail'
  | 'checkout-time';
