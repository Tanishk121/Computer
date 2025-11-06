# BLUORNG Clone - API Contracts & Integration Plan

## 1. API Endpoints

### Products
- `GET /api/products` - Get all products with optional filters
  - Query params: category, isNew, search, sortBy, limit, skip
  - Response: { products: Product[], total: number }

- `GET /api/products/:id` - Get single product by ID
  - Response: Product object

- `POST /api/products` - Create new product (admin)
  - Body: Product data
  - Response: Created product

- `PUT /api/products/:id` - Update product (admin)
  - Body: Updated product data
  - Response: Updated product

- `DELETE /api/products/:id` - Delete product (admin)
  - Response: Success message

### User Authentication
- `POST /api/auth/register` - Register new user
  - Body: { name, email, password }
  - Response: { user, token }

- `POST /api/auth/login` - Login user
  - Body: { email, password }
  - Response: { user, token }

- `GET /api/auth/me` - Get current user
  - Headers: Authorization Bearer token
  - Response: User object

### Cart
- `GET /api/cart` - Get user's cart
  - Headers: Authorization Bearer token
  - Response: Cart object with items

- `POST /api/cart/add` - Add item to cart
  - Body: { productId, size, quantity }
  - Response: Updated cart

- `PUT /api/cart/update` - Update cart item quantity
  - Body: { productId, size, quantity }
  - Response: Updated cart

- `DELETE /api/cart/remove` - Remove item from cart
  - Body: { productId, size }
  - Response: Updated cart

### Orders
- `POST /api/orders` - Create new order
  - Body: { shippingAddress, paymentMethod, items }
  - Response: Created order

- `GET /api/orders` - Get user's orders
  - Headers: Authorization Bearer token
  - Response: Order[] array

- `GET /api/orders/:id` - Get single order
  - Response: Order object

## 2. Data Models

### Product
```
{
  _id: ObjectId,
  name: String,
  price: Number,
  originalPrice: Number (optional),
  images: String[],
  category: String,
  description: String,
  sizes: String[],
  isNew: Boolean,
  stock: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### User
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  createdAt: Date,
  updatedAt: Date
}
```

### Cart
```
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    size: String,
    quantity: Number
  }],
  updatedAt: Date
}
```

### Order
```
{
  _id: ObjectId,
  userId: ObjectId,
  orderNumber: String,
  items: [{
    productId: ObjectId,
    name: String,
    price: Number,
    size: String,
    quantity: Number,
    image: String
  }],
  subtotal: Number,
  shipping: Number,
  total: Number,
  shippingAddress: {
    name: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
    phone: String
  },
  paymentMethod: String,
  paymentStatus: String (pending/paid/failed),
  orderStatus: String (processing/shipped/delivered/cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

## 3. Mock Data to Replace

Currently in `/app/frontend/src/data/mockData.js`:
- products array (8 products) → Replace with API call to `/api/products`
- categories array → Can remain static or fetch from `/api/categories`
- storeLocations array → Can remain static

## 4. Frontend-Backend Integration Steps

### Phase 1: Products
1. Create Product model in backend
2. Implement product API endpoints
3. Seed database with initial product data
4. Replace mock products in Home.jsx with API call
5. Update Shop.jsx to fetch products from API
6. Update ProductDetail.jsx to fetch single product

### Phase 2: Authentication
1. Create User model with password hashing
2. Implement JWT authentication
3. Create auth API endpoints
4. Update Login.jsx to call API instead of localStorage
5. Add AuthContext for global auth state
6. Protect cart and order routes

### Phase 3: Cart & Orders
1. Create Cart and Order models
2. Implement cart API endpoints
3. Implement order API endpoints
4. Update Cart.jsx to sync with backend
5. Create Checkout page with order creation
6. Add order history page

## 5. Environment Variables Needed

Backend (.env):
- MONGO_URL (already exists)
- DB_NAME (already exists)
- JWT_SECRET
- JWT_EXPIRE

Frontend (.env):
- REACT_APP_BACKEND_URL (already exists)

## 6. Testing Strategy

1. Test all product endpoints with different filters
2. Test authentication flow (register, login, protected routes)
3. Test cart operations (add, update, remove)
4. Test order creation and retrieval
5. Test error handling for invalid data
6. Test frontend-backend integration for all pages
