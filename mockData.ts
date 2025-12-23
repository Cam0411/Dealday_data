
import { Product, CommunityPost, ShoppingPlan, StoreFavorite, Store } from './types';

export const categories = [
  { id: 'beverage', name: 'Đồ uống' },
  { id: 'food', name: 'Thực phẩm', },
  { id: 'household', name: 'Gia dụng',  },
  { id: 'fresh', name: 'Thực phẩm tươi',  },
];

export const stores: Store[] = [
  { 
    id: 1, 
    name: "Bách Hóa Xanh", 
    address: "123 Nguyễn Văn Linh, Q7", 
    distance: 0.9, 
    phone: "19001234", 
    logo: "https://ik.imagekit.io/39wvgoqre/DEALDAY/Logo%20banner/Ellipse%209%20(1).png",
    banner: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000",
    rating: 4.9,
    reviewCount: 20000,
    location: { lat: 10.7715, lng: 106.6910 } 
  },
  { 
    id: 2, 
    name: "WinMart+", 
    address: "456 Lê Văn Việt, Q9", 
    distance: 1.2, 
    phone: "19004567", 
    logo: "https://ik.imagekit.io/39wvgoqre/DEALDAY/Logo%20banner/628c054a618e1928c739eb83_After_winmart-100.jpg",
    banner: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=1000",
    rating: 4.7,
    reviewCount: 15000,
    location: { lat: 10.7725, lng: 106.6930 } 
  },
  { 
    id: 3, 
    name: "Circle K", 
    address: "789 Võ Văn Ngân, Thủ Đức", 
    distance: 2.1, 
    phone: "19007890", 
    logo: "https://ik.imagekit.io/39wvgoqre/DEALDAY/Logo%20banner/images%20(2).png",
    banner: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&q=80&w=1000",
    rating: 4.5,
    reviewCount: 12000,
    location: { lat: 10.7700, lng: 106.6920 } 
  },
  { 
    id: 4, 
    name: "Co.opmart", 
    address: "321 Phan Văn Trị, Gò Vấp", 
    distance: 1.8, 
    phone: "19003210", 
    logo: "https://ik.imagekit.io/39wvgoqre/DEALDAY/Logo%20banner/images%20(23).jpg",
    banner: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000",
    rating: 4.8,
    reviewCount: 18000,
    location: { lat: 10.7690, lng: 106.6900 } 
  },
];

const rawData = [
  { id: 1, name: "Nước suối Aquafina 500ml", price: 7000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/1.jpg?updatedAt=1762673021140" },
  { id: 2, name: "Trà Xanh Không Độ 455ml", price: 12000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/2.jpg?updatedAt=1762673021172" },
  { id: 3, name: "Nước tăng lực Sting Dâu 330ml", price: 11000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/3.jpg?updatedAt=1762673021177" },
  { id: 4, name: "Bánh gạo One One 150g", price: 20000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/4.jpg?updatedAt=1762673021065" },
  { id: 5, name: "Nước tương Tam Thái Tử 500ml", price: 22000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/5.jpg?updatedAt=1762673021181" },
  { id: 6, name: "Sữa chua uống TH True Yogurt 180ml", price: 10000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/6.jpg?updatedAt=1762673021154" },
  { id: 7, name: "Dầu ăn Simply 1L", price: 70000, cat: "household", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/7.jpg?updatedAt=1762673021212" },
  { id: 8, name: "Giấy vệ sinh Bless You 10 cuộn", price: 55000, cat: "household", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/8.jpg?updatedAt=1762673021167" },
  { id: 9, name: "Nước lau sàn Gift Lavender 1L", price: 40000, cat: "household", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/9.jpg?updatedAt=1762673021022" },
  { id: 10, name: "Nước rửa tay Lifebuoy 500ml", price: 65000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/10.jpg?updatedAt=1762673021056" },
  { id: 11, name: "Bánh Chocopie 360g", price: 48000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/11.jpg?updatedAt=1762673021162" },
  { id: 12, name: "Sữa đậu nành Fami 200ml", price: 6000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/12.jpg?updatedAt=1762673021139" },
  { id: 13, name: "Mì Omachi Sườn Hầm 80g", price: 7500, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/13.jpg?updatedAt=1762673021166" },
  { id: 14, name: "Gạo ST25 5kg", price: 165000, cat: "household", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/14.jpg?updatedAt=1762673021165" },
  { id: 15, name: "Dầu gội Pantene 650ml", price: 175000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/15.jpg?updatedAt=1762673021157" },
  { id: 16, name: "Nước ngọt Pepsi 1.5L", price: 19000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/16.jpg?updatedAt=1762673021123" },
  { id: 17, name: "Trà Ô Long Tea+ 455ml", price: 13000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/17.jpg?updatedAt=1762673021148" },
  { id: 18, name: "Sữa tươi Vinamilk 1L", price: 45000, cat: "household", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/18.jpg?updatedAt=1762673021069" },
  { id: 19, name: "Khăn giấy Pulppy 200 tờ", price: 14000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/19.jpg?updatedAt=1762673021040" },
  { id: 20, name: "Nước mắm Nam Ngư 900ml", price: 30000, cat: "household", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/20.jpg?updatedAt=1762673021058" },
  { id: 21, name: "Bột giặt OMO 3kg", price: 205000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/21.jpg?updatedAt=1762673021225" },
  { id: 22, name: "Snack Poca Vị Bít Tết 52g", price: 12000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/22.jpg?updatedAt=1762673021093" },
  { id: 23, name: "Sữa Milo 180ml", price: 12000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/23.jpg?updatedAt=1762673021207" },
  { id: 24, name: "Nước tương Maggi 700ml", price: 25000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/24.jpg?updatedAt=1762673021202" },
  { id: 25, name: "Cà phê hòa tan G7 3in1", price: 52000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/25.jpg?updatedAt=1762673020977" },
  { id: 26, name: "Bánh Cosy Marie 200g", price: 22000, cat: "household", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/26.jpg?updatedAt=1762673021172" },
  { id: 27, name: "Nước giặt Ariel 2.4kg", price: 180000, cat: "food", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/27.jpg?updatedAt=1762673020868" },
  { id: 28, name: "Dầu ăn Tường An 1L", price: 65000, cat: "beverage", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/28.jpg?updatedAt=1762673020810" },
  { id: 29, name: "Nước khoáng Lavie 1.5L", price: 11000, cat: "fresh", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/29.jpg?updatedAt=1762673020900" },
  { id: 30, name: "Trứng gà Ba Huân hộp 10 quả", price: 48000, cat: "fresh", img: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/30.jpg?updatedAt=1762673020834" }
];

export const mockProducts: Product[] = rawData.map(item => {
  const discount = Math.floor(Math.random() * 20) + 10; // Random discount 10-30%
  const originalPrice = Math.round((item.price / (1 - discount/100)) / 1000) * 1000;
  
  return {
    id: item.id,
    name: item.name,
    brand: item.name.split(' ')[0], // Tạm lấy từ đầu làm thương hiệu
    category: item.cat,
    originalPrice: originalPrice,
    salePrice: item.price,
    discountPercent: discount,
    store: stores[item.id % stores.length],
    stock: Math.floor(Math.random() * 50) + 5,
    rating: (Math.random() * 1 + 4).toFixed(1) as any,
    reviewCount: Math.floor(Math.random() * 1000) + 100,
    image: item.img,
    expiryDate: "30/12/2025",
    isHotDeal: item.id % 5 === 0,
    description: `${item.name} – sản phẩm chính hãng, chất lượng ổn định.`
  };
});

export const mockCommunityPosts: CommunityPost[] = [
  {
    id: 1,
    author: "Thanh Tùng",
    avatar: "👨‍💻",
    content: "Mọi người ơi, Winmart+ đang có deal lốc 10 trứng gà Ba Huân cực rẻ luôn. Chỉ 48k thôi. Chạy ngay kẻo hết!",
    image: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/30.jpg?updatedAt=1762673020834",
    dealTag: "Trứng gà Ba Huân",
    likes: 200,
    comments: 30,
    shares: 67,
    saves: 100,
    views: 2080,
    time: "2 giờ trước",
    analytics: {
      viewTrend: [100, 250, 400, 600, 550, 800, 1100, 1500, 1200, 1400],
      saveTrend: [30, 45, 20, 25, 15, 30],
      followerRatio: 73.8,
      interactionCount: 397,
      totalUsersUsed: 510
    }
  },
  {
    id: 2,
    author: "Lan Anh",
    avatar: "👩‍🍳",
    content: "Dầu ăn Tường An đang giảm mạnh còn 65k tại Bách Hóa Xanh nha mọi người.",
    image: "https://ik.imagekit.io/39wvgoqre/DEALDAY/List%20data%202/28.jpg?updatedAt=1762673020810",
    dealTag: "Dầu ăn Tường An",
    likes: 89,
    comments: 24,
    shares: 12,
    saves: 45,
    views: 1200,
    time: "5 giờ trước",
    analytics: {
      viewTrend: [50, 120, 300, 450, 400, 600, 800, 700, 750, 900],
      saveTrend: [10, 15, 5, 8, 3, 4],
      followerRatio: 45.2,
      interactionCount: 156,
      totalUsersUsed: 230
    }
  }
];

export const mockShoppingPlans: ShoppingPlan[] = [
  {
    id: 'plan_1',
    title: 'Giáng Sinh',
    date: '24.12.2025',
    remainingTime: '12 ngày 07:15:30',
    countdown: '72:59:59',
    productIcons: ['🥤', '🥩', '🍰'],
    productCount: 5,
    color: 'bg-pink-100'
  },
  {
    id: 'plan_2',
    title: 'Sinh nhật Mẹ',
    date: '05.11.2025',
    remainingTime: 'Còn 3 ngày 17:30:45',
    countdown: '72:59:59',
    productIcons: ['🧴', '🧴', '🥬'],
    productCount: 7,
    color: 'bg-orange-100'
  },
  {
    id: 'plan_3',
    title: 'Lương về',
    date: '01.11.2025',
    remainingTime: 'Còn 1 ngày 02:15:20',
    countdown: '45:59:59',
    productIcons: ['🍜', '🧺', '🧼'],
    productCount: 12,
    color: 'bg-yellow-100'
  },
  {
    id: 'plan_4',
    title: 'Cúng rằm',
    date: '15.11.2025',
    remainingTime: 'Còn 10 ngày 05:40:12',
    countdown: '',
    productIcons: ['🍎', '🍗', '🍚'],
    productCount: 5,
    color: 'bg-green-100'
  }
];

export const mockStoreFavorites: StoreFavorite[] = [
  {
    id: 'store_fav_1',
    storeName: 'GO! Miền Đông',
    distance: 'Cách 2.1km',
    productIcons: ['🥑', '🥩', '🧺'],
    productCount: 5,
    color: 'bg-blue-100'
  },
  {
    id: 'store_fav_2',
    storeName: 'AEON Bình Tân',
    distance: 'Cách 10km',
    productIcons: ['🥤', '🧴', '🍪'],
    productCount: 12,
    countdown: '2:59:59',
    color: 'bg-pink-100'
  },
  {
    id: 'store_fav_3',
    storeName: 'BHX Trường Sơn',
    distance: 'Cách 3.8km',
    productIcons: ['🍜', '🥬', '🍚'],
    productCount: 8,
    color: 'bg-purple-100'
  },
  {
    id: 'store_fav_4',
    storeName: 'MINISTOP Thành Thái',
    distance: 'Cách 700m',
    productIcons: ['🍱', '🥤'],
    productCount: 3,
    countdown: '6:59:59',
    color: 'bg-yellow-100'
  }
];
