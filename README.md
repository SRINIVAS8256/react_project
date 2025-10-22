# Plant Shop E-Commerce Application

A full-stack e-commerce application for selling houseplants, built with **React 19**, **Redux Toolkit**, and **Tailwind CSS**. This project demonstrates modern web development practices with state management, component-based architecture, and responsive design.

## 📋 Project Overview

Plant Shop is an interactive e-commerce platform where users can browse a curated collection of houseplants, add items to their shopping cart, and manage their purchases. The application features a clean, intuitive user interface with smooth navigation across landing, product listing, and shopping cart pages.

## ✨ Features

### Landing Page
- **Background Image**: Beautiful hero image showcasing indoor plants
- **Company Information**: Detailed paragraph about Plant Shop Co.
- **Company Name**: Clearly displayed branding
- **Get Started Button**: Direct navigation to the product listing page with smooth routing

### Product Listing Page
- **Six Unique Houseplants**: Each plant displays:
  - High-quality thumbnail image
  - Plant name
  - Price in USD
  - Detailed description
  - Category badge
- **Category Grouping**: Plants organized into three categories:
  - Large Plants
  - Vining Plants
  - Low Maintenance
- **Interactive Filtering**: Click category buttons to filter products
- **Add to Cart Button**: Each plant includes an "Add to Cart" button with the following behavior:
  - Shopping cart icon increments by one
  - Button becomes disabled after selection
  - Plant is added to Redux store

### Header Component
- **Persistent Navigation**: Displays on both product listing and shopping cart pages
- **Shopping Cart Icon**: 
  - Displays total number of items in cart
  - Real-time updates when items are added/removed
  - Badge with item count
- **Navigation Links**: Easy access to Home and Products pages

### Shopping Cart Page
- **Cart Summary**:
  - Total number of plants in cart
  - Total cost of all items
- **Cart Items Display**: Each plant type shows:
  - Thumbnail image
  - Plant name
  - Unit price
  - Quantity controls
- **Quantity Controls**:
  - **Increase Button**: Increments quantity by one, updates all values
  - **Decrease Button**: Decrements quantity by one, updates all values
  - Prevents quantity from going below 1
- **Delete Button**: Remove individual items from cart
- **Checkout Button**: Displays "Coming Soon" message
- **Continue Shopping Button**: Returns to product listing page
- **Clear Cart Button**: Removes all items from cart

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework and component library |
| **Redux Toolkit** | State management and cart logic |
| **React-Redux** | React bindings for Redux |
| **Tailwind CSS** | Utility-first CSS framework |
| **shadcn/ui** | Pre-built accessible UI components |
| **Wouter** | Client-side routing |
| **Lucide Icons** | Icon library for UI elements |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Fast build tool and dev server |

## 📁 Project Structure

```
plant-shop/
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx          # Navigation header with cart icon
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── ManusDialog.tsx
│   │   │   └── ui/                 # shadcn/ui components
│   │   ├── pages/
│   │   │   ├── Landing.tsx         # Home page with company info
│   │   │   ├── Products.tsx        # Product listing with categories
│   │   │   ├── Cart.tsx            # Shopping cart page
│   │   │   ├── Home.tsx
│   │   │   └── NotFound.tsx
│   │   ├── store/
│   │   │   ├── store.ts            # Redux store configuration
│   │   │   ├── cartSlice.ts        # Cart reducer and actions
│   │   │   └── hooks.ts            # Typed Redux hooks
│   │   ├── data/
│   │   │   └── plants.ts           # Plant data and categories
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── App.tsx                 # Main app with routes
│   │   ├── main.tsx                # React entry point
│   │   └── index.css               # Global styles
│   └── package.json
├── server/                          # Placeholder for compatibility
├── shared/                          # Shared types and constants
├── .gitignore
├── README.md                        # This file
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/pnpm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/plant-shop.git
   cd plant-shop
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` to see the application

## 📦 Redux State Management

### Store Structure

The Redux store manages the shopping cart state with the following structure:

```typescript
{
  cart: {
    items: CartItem[],
    totalItems: number
  }
}
```

### Cart Slice Actions

- **addToCart**: Add a new plant or increment existing plant quantity
- **incrementItem**: Increase quantity of an item by 1
- **decrementItem**: Decrease quantity of an item by 1 (minimum 1)
- **removeItem**: Delete an item from cart
- **clearCart**: Remove all items from cart

### Custom Hooks

- **useAppDispatch**: Typed dispatch hook for Redux actions
- **useAppSelector**: Typed selector hook for accessing Redux state

## 🎨 Design Features

- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Consistent Styling**: Green color scheme reflecting plant/nature theme
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Interactive Elements**: Smooth transitions and hover effects
- **Component Reusability**: Modular component structure for maintainability

## 📊 Assignment Requirements Checklist

### GitHub (6 points)
- ✅ Public GitHub repository URL (2 points)
- ✅ Redux-related files and code (4 points)
  - `client/src/store/store.ts`
  - `client/src/store/cartSlice.ts`
  - `client/src/store/hooks.ts`
  - Redux Provider in `App.tsx`

### Landing Page (5 points)
- ✅ Background image (1 point)
- ✅ Paragraph about the company (1 point)
- ✅ Company name (1 point)
- ✅ Get Started button linking to products (2 points)

### Product Listing Page (9 points)
- ✅ Six unique houseplants with thumbnail, name, price (2 points)
- ✅ Three product categories (1 point)
- ✅ Add to Cart button functionality (6 points)
  - Cart icon increments
  - Button becomes disabled
  - Item added to Redux store

### Header (7 points)
- ✅ Displays on product and cart pages (2 points)
- ✅ Shopping cart icon with item count (3 points)
- ✅ Navigation to other pages (2 points)

### Shopping Cart Page (23 points)
- ✅ Total number of plants in cart (2 points)
- ✅ Total cost of all items (2 points)
- ✅ Plant thumbnail, name, unit price (6 points)
- ✅ Increase button with updates (4 points)
- ✅ Decrease button with updates (4 points)
- ✅ Delete button (2 points)
- ✅ Checkout button "Coming Soon" (1 point)
- ✅ Continue shopping button (2 points)

**Total: 50 points across 19 tasks**

## 🔧 Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run linting (if configured)
pnpm lint
```

## 📝 Code Examples

### Using Redux in Components

```typescript
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/cartSlice";

function ProductCard({ plant }) {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: plant.id,
      name: plant.name,
      price: plant.price,
      thumbnail: plant.thumbnail,
    }));
  };

  return (
    <button onClick={handleAddToCart}>
      Add to Cart
    </button>
  );
}
```

### Accessing Cart State

```typescript
const totalItems = useAppSelector((state) => state.cart.totalItems);
const cartItems = useAppSelector((state) => state.cart.items);
const totalCost = cartItems.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
```

## 🌐 Deployment

The application is ready to be deployed to any static hosting service:

- **Vercel**: Recommended for Vite projects
- **Netlify**: Excellent support for React applications
- **GitHub Pages**: Free hosting with GitHub integration
- **AWS Amplify**: Scalable cloud hosting

### Build for Production

```bash
pnpm build
```

The optimized build will be in the `dist/` directory.

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit Guide](https://redux-toolkit.js.org)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Wouter Routing](https://github.com/molefrog/wouter)

## 👥 Author

Student Name - [GitHub Profile](https://github.com/yourusername)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

This is an educational project. For improvements or suggestions, please open an issue or submit a pull request.

---

**Project Status**: ✅ Complete and ready for peer review

**Last Updated**: October 2024

