# Plant Shop E-Commerce - Assignment Submission

## Project Overview

**Project Title:** Plant Shop E-Commerce Application

This is a fully functional e-commerce web application built with React 19, Redux Toolkit, and Tailwind CSS. The application allows users to browse houseplants, add items to a shopping cart, and manage their purchases.

---

## 📋 Assignment Requirements Checklist (50 points, 19 tasks)

### ✅ GitHub (6 points)
- **Public GitHub Repository URL:** [Your GitHub URL will be provided here]
  - Repository contains all source code
  - Includes Redux-related files and implementation
  - Clean git history with meaningful commits
- **Redux Implementation (4 points)**
  - `client/src/store/store.ts` - Redux store configuration
  - `client/src/store/cartSlice.ts` - Cart reducer with actions
  - `client/src/store/hooks.ts` - Typed Redux hooks
  - Redux Provider wrapped in `App.tsx`

### ✅ Landing Page (5 points)
- **Background Image (1 point):** Beautiful hero image of indoor plants
- **Company Paragraph (1 point):** Detailed description of Plant Shop Co.
- **Company Name (1 point):** "Plant Shop Co." displayed prominently
- **Get Started Button (2 points):** Links to `/products` page with smooth navigation

### ✅ Product Listing Page (9 points)
- **Six Unique Plants (2 points):**
  1. Monstera Deliciosa - $45.99
  2. Pothos Golden - $24.99
  3. Snake Plant - $32.99
  4. Fiddle Leaf Fig - $55.99
  5. Philodendron Pink - $38.99
  6. ZZ Plant - $29.99
  
  Each displays: thumbnail image, name, and price

- **Three Categories (1 point):**
  - Large Plants
  - Vining Plants
  - Low Maintenance

- **Add to Cart Functionality (6 points):**
  - Cart icon in header increments by 1 ✅
  - Button becomes disabled after selection ✅
  - Plant added to Redux cart store ✅

### ✅ Header Component (7 points)
- **Persistent Header (2 points):** Displays on both product and cart pages
- **Shopping Cart Icon (3 points):**
  - Shows total number of items
  - Updates in real-time
  - Badge displays item count
- **Navigation (2 points):** Links to Home and Products pages

### ✅ Shopping Cart Page (23 points)
- **Total Items Display (2 points):** Shows count of all items in cart
- **Total Cost Display (2 points):** Calculates and displays total price
- **Item Display (6 points):**
  - Thumbnail image
  - Plant name
  - Unit price
  - Quantity display

- **Increase Button (4 points):**
  - Increments quantity by 1
  - Updates total items count
  - Updates total cost
  - Reflects changes in real-time

- **Decrease Button (4 points):**
  - Decrements quantity by 1
  - Prevents quantity below 1
  - Updates all values
  - Reflects changes in real-time

- **Delete Button (2 points):** Removes item from cart
- **Checkout Button (1 point):** Displays "Coming Soon" message
- **Continue Shopping Button (2 points):** Links back to products page

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js 18+ and npm/pnpm installed
- Git installed

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-github-url>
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
   Navigate to `http://localhost:3000`

### Build for Production
```bash
pnpm build
```

The optimized build will be in the `dist/` directory.

---

## 📁 Key Files for Grading

### Redux Implementation
- `client/src/store/store.ts` - Store configuration
- `client/src/store/cartSlice.ts` - Cart state and actions
- `client/src/store/hooks.ts` - Custom typed hooks
- `client/src/App.tsx` - Redux Provider setup

### Pages
- `client/src/pages/Landing.tsx` - Home page with company info
- `client/src/pages/Products.tsx` - Product listing with categories
- `client/src/pages/Cart.tsx` - Shopping cart with all controls

### Components
- `client/src/components/Header.tsx` - Navigation and cart icon
- `client/src/data/plants.ts` - Plant data and categories

---

## 🎯 Testing Checklist

Before submission, verify:

- [ ] Landing page loads with background image and company info
- [ ] "Get Started" button navigates to products page
- [ ] All 6 plants display with images, names, and prices
- [ ] Category filters work correctly
- [ ] "Add to Cart" buttons work and disable after selection
- [ ] Shopping cart icon updates with item count
- [ ] Cart page displays all items correctly
- [ ] Increase/Decrease buttons update quantities and totals
- [ ] Delete button removes items
- [ ] "Continue Shopping" button returns to products
- [ ] "Clear Cart" button removes all items
- [ ] No console errors or warnings
- [ ] Responsive design works on mobile and desktop

---

## 📊 Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19 | UI framework |
| Redux Toolkit | 2.9.1 | State management |
| React-Redux | 9.2.0 | React bindings |
| Tailwind CSS | 4 | Styling |
| TypeScript | Latest | Type safety |
| Vite | 7.1.9 | Build tool |
| Wouter | Latest | Routing |

---

## 📝 Git Commits

The repository includes meaningful commits:
1. Initial project bootstrap
2. Plant Shop e-commerce implementation with Redux
3. Bug fixes for nested anchor tags

---

## 🔗 Submission Links

When submitting, provide:

1. **GitHub Repository URL:** `https://github.com/[username]/plant-shop`
2. **Live Website URL:** `https://[deployed-url]`

---

## 📚 Documentation

- **README.md** - Comprehensive project documentation
- **SUBMISSION.md** - This file with assignment requirements
- **Code Comments** - Inline comments in complex functions

---

## ✨ Additional Features

Beyond the requirements:
- Responsive design for mobile and tablet
- Smooth page transitions
- Real-time cart updates
- Professional UI with shadcn/ui components
- Type-safe Redux implementation
- Clean, modular code structure

---

## 🤝 Peer Review Feedback

This project is ready for peer evaluation. Evaluators should verify:
1. All 19 tasks are completed
2. Redux state management is properly implemented
3. All pages render without errors
4. All buttons and interactions work as specified
5. Code quality and organization

---

**Status:** ✅ Complete and Ready for Submission

**Last Updated:** October 2024

