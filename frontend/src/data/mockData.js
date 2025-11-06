// Mock data for BLUORNG products
export const products = [
  {
    id: 1,
    name: "HALLOWEEN 2025 T-SHIRT",
    price: 5200,
    images: [
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800",
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800"
    ],
    category: "t-shirts",
    description: "Premium graphic t-shirt with Halloween theme",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: true
  },
  {
    id: 2,
    name: "GREY CHECKMATE T-SHIRT",
    price: 4700,
    images: [
      "https://images.unsplash.com/photo-1588117260148-b47818741c74?w=800",
      "https://images.unsplash.com/photo-1588117260148-b47818741c74?w=800"
    ],
    category: "t-shirts",
    description: "3D chess piece graphic print t-shirt",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: true
  },
  {
    id: 3,
    name: "WHITE COMMITMENT T-SHIRT",
    price: 4200,
    images: [
      "https://images.pexels.com/photos/1036396/pexels-photo-1036396.jpeg?w=800",
      "https://images.pexels.com/photos/1036396/pexels-photo-1036396.jpeg?w=800"
    ],
    category: "t-shirts",
    description: "Quoted tee with motivational message",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: true
  },
  {
    id: 4,
    name: "RED ASSUMPTION T-SHIRT",
    price: 4200,
    images: [
      "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800",
      "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800"
    ],
    category: "t-shirts",
    description: "Motivational quoted tee in red",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: true
  },
  {
    id: 5,
    name: "BLACK NOCTURNAL HOODIE",
    price: 13995,
    originalPrice: 9995,
    images: [
      "https://images.unsplash.com/photo-1512400930990-e0bc0bd809df?w=800",
      "https://images.unsplash.com/photo-1618333262686-d0bdf1e9089f?w=800"
    ],
    category: "hoodies",
    description: "Premium oversized hoodie with nocturnal design",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: false
  },
  {
    id: 6,
    name: "OLIVE NOCTURNAL HOODIE",
    price: 13995,
    images: [
      "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?w=800",
      "https://images.unsplash.com/photo-1732475530155-90158f3b5f79?w=800"
    ],
    category: "hoodies",
    description: "Premium oversized hoodie in olive green",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: false
  },
  {
    id: 7,
    name: "BLACK SIGNAL SWEATSHIRT",
    price: 8495,
    images: [
      "https://images.pexels.com/photos/634785/pexels-photo-634785.jpeg?w=800",
      "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=800"
    ],
    category: "sweatshirts",
    description: "Comfortable signal design sweatshirt",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: false
  },
  {
    id: 8,
    name: "YELLOW NOCTURNAL SWEATSHIRT",
    price: 9995,
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800"
    ],
    category: "sweatshirts",
    description: "Bold yellow nocturnal sweatshirt",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: false
  }
];

export const categories = [
  { name: "New In", path: "/new-in" },
  { name: "T-Shirts", path: "/category/t-shirts" },
  { name: "Hoodies", path: "/category/hoodies" },
  { name: "Sweatshirts", path: "/category/sweatshirts" },
  { name: "Jackets", path: "/category/jackets" },
  { name: "Polos", path: "/category/polos" },
  { name: "Bottoms", path: "/category/bottoms" }
];

export const storeLocations = [
  {
    city: "SURAT STORE",
    address: "123, Premium Plaza, Ring Road, Surat, Gujarat 395001",
    phone: "+91 95991 99999",
    image: "https://images.pexels.com/photos/34590971/pexels-photo-34590971.jpeg?w=800"
  }
];
