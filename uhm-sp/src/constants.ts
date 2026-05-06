import { 
  Palette, 
  LayoutGrid, 
  Monitor, 
  UserCircle, 
  Youtube, 
  Gamepad2,
  Play, 
  ShoppingBag, 
  ImageIcon 
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  { id: 'all', label: 'All Assets', icon: LayoutGrid, hasMotion: true, hasStatic: true },
  { id: 'banner', label: 'BANNER', icon: Monitor, hasMotion: true, hasStatic: true },
  { id: 'avatar', label: 'AVATAR', icon: UserCircle, hasMotion: false, hasStatic: true },
  { id: 'thumbnail', label: 'THUMBNAIL', icon: Play, hasMotion: true, hasStatic: true },
  { id: 'wallpaper', label: 'WALLPAPER', icon: ImageIcon, hasMotion: false, hasStatic: true },
  { id: 'youtube', label: 'BANNER YOUTUBE', icon: Youtube, hasMotion: true, hasStatic: true },
  { id: 'discord', label: 'BANNER DISCORD', icon: Gamepad2, hasMotion: true, hasStatic: true },
  { id: 'shop', label: 'BANNER SHOP', icon: ShoppingBag, hasMotion: false, hasStatic: true },
];

export const ALL_ASSETS = [
  {
    id: 1,
    category: 'banner',
    isMotion: true,
    brand: 'Ae',
    title: "Abstract Neon Landscape 3D",
    subtitle: "Animated 3D World Pack",
    price: 909,
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-cyan-500/20 to-purple-500/20"
  },
  {
    id: 2,
    category: 'LOGO',
    isMotion: false,
    brand: 'Ps',
    title: "Eco Green Minimalist",
    subtitle: "Organic Brand Identity",
    price: 450,
    image: "https://i.postimg.cc/mD36p7hG/eco-logo.png",
    gradient: "from-green-500/20 to-emerald-500/20"
  },
  {
    id: 101,
    category: 'LOGO',
    isMotion: false,
    brand: 'Ai',
    title: "Cyber Tech Sphere",
    subtitle: "Digital Future Logo",
    price: 620,
    image: "https://i.postimg.cc/XvW8hG2B/tech-logo.png",
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: 102,
    category: 'LOGO',
    isMotion: false,
    brand: 'Ps',
    title: "Phoenix Ember Design",
    subtitle: "Creative Flame Mascot",
    price: 780,
    image: "https://i.postimg.cc/8P2zP8x6/phoenix-logo.png",
    gradient: "from-orange-500/20 to-red-500/20"
  },
  {
    id: 103,
    category: 'LOGO',
    isMotion: false,
    brand: 'Ai',
    title: "Aqua Flow Stream",
    subtitle: "Fluid Dynamic Symbol",
    price: 390,
    image: "https://i.postimg.cc/fRL6Y9tY/aqua-logo.png",
    gradient: "from-cyan-400/20 to-blue-600/20"
  },
  {
    id: 104,
    category: 'LOGO',
    isMotion: false,
    brand: 'Ps',
    title: "Luxury Gold Crown",
    subtitle: "Premium Elegant Mark",
    price: 950,
    image: "https://i.postimg.cc/7Z9Y3v4P/luxury-logo.png",
    gradient: "from-yellow-400/20 to-orange-600/20"
  },
  {
    id: 23,
    category: 'thumbnail',
    isMotion: false,
    brand: 'Ps',
    title: "Vibrant Gradient Identity",
    subtitle: "Minimal Static Logo Kit",
    price: 580,
    image: "https://i.postimg.cc/s2tvbqsB/demo-adddd.png",
    gradient: "from-magenta-500/20 to-orange-500/20"
  },
  {
    id: 65,
    category: 'thumbnail',
    isMotion: false,
    brand: 'Ps',
    title: "Vibrant Gradient Identity",
    subtitle: "Minimal Static Logo Kit",
    price: 580,
    image: "https://i.postimg.cc/6pnVHrr5/psd-2-(1).png",
    gradient: "from-magenta-500/20 to-orange-500/20"
  },
  {
    id: 3,
    category: 'thumbnail',
    isMotion: false,
    brand: 'Ae',
    title: "Creative Dynamic Thumbnails",
    subtitle: "Animated Video Assets",
    price: 200,
    image: "https://i.postimg.cc/HkX0Swwg/thumb-blox.png",
    gradient: "from-blue-500/20 to-emerald-500/20"
  },
  {
    id: 4,
    category: 'youtube',
    isMotion: false,
    brand: 'Ps',
    title: "Pro YouTube Channel Art",
    subtitle: "High-Res Static Banner",
    price: 990,
    image: "https://images.unsplash.com/photo-1541462608141-ad61f6830c2c?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-pink-500/20 to-indigo-500/20"
  },
  {
    id: 5,
    category: 'discord',
    isMotion: true,
    brand: 'Ae',
    title: "Neon Pulse Discord Banner",
    subtitle: "Animated Server Asset",
    price: 150,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
    gradient: "from-indigo-500/20 to-purple-500/20"
  },
  {
    id: 6,
    category: 'avatar',
    isMotion: false,
    brand: 'Ps',
    title: "Vaporwave Mascot Avatar",
    subtitle: "PFP Profile Picture",
    price: 85,
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop",
    gradient: "from-purple-500/20 to-pink-500/20"
  },
  {
    id: 7,
    category: 'shop',
    isMotion: false,
    brand: 'Ps',
    title: "E-commerce Promo Hero",
    subtitle: "Modern Shopping Banner",
    price: 320,
    image: "https://images.unsplash.com/photo-1626908013947-4bc5a7964523?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-yellow-500/20 to-orange-500/20"
  },
  {
    id: 8,
    category: 'wallpaper',
    isMotion: false,
    brand: 'Ps',
    title: "Cyberpunk Cityscape 4K",
    subtitle: "Desktop Background",
    price: 45,
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-cyan-500/20 to-blue-500/20"
  }
];
