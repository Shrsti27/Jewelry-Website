# NIORA - Luxury Lab-Grown Diamond Jewelry E-Commerce

A modern, fully-responsive luxury jewelry e-commerce website built with Next.js, React, Redux Toolkit, and Tailwind CSS.

## Features

### Core Features
- **Homepage** with hero section, featured products, and multiple category sections
- **Product Search & Filtering** with dynamic filters by category, shape, and metal type
- **User Authentication** with login and signup forms with validation
- **Shopping Cart** with persistent storage for logged-in and guest users
- **Wishlist** functionality with heart icon integration
- **Product Detail Pages** with customization options (metal type, size)
- **Dynamic Currency Conversion** with real-time price updates
- **Newsletter Subscription** in footer with email validation
- **Responsive Design** optimized for mobile, tablet, and desktop

### Technical Features
- Redux Toolkit for state management (cart, wishlist, auth, currency)
- Client-side form validation with error handling
- LocalStorage persistence for cart and wishlist
- Smooth animations and transitions
- Accessible UI with semantic HTML and ARIA labels
- Mobile-first responsive design

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **HTTP Client**: Axios (ready for integration)
- **Language**: TypeScript

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx              # Root layout with Redux provider
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles and theme
│   ├── login/page.tsx          # Login page
│   ├── signup/page.tsx         # Signup page
│   ├── search/page.tsx         # Product search page
│   ├── cart/page.tsx           # Shopping cart page
│   ├── wishlist/page.tsx       # Wishlist page
│   └── product/[id]/page.tsx   # Product detail page
├── components/
│   ├── header.tsx              # Navigation header
│   ├── footer.tsx              # Footer with newsletter
│   ├── currency-selector.tsx   # Currency switcher
│   └── sections/               # Homepage sections
│       ├── hero-section.tsx
│       ├── featured-products.tsx
│       ├── shop-by-shape.tsx
│       ├── shop-by-category.tsx
│       ├── customize-section.tsx
│       ├── brillance-section.tsx
│       ├── testimonials-section.tsx
│       ├── blog-section.tsx
│       └── features-section.tsx
├── lib/
│   ├── store.ts                # Redux store configuration
│   ├── hooks.ts                # Custom Redux hooks
│   └── slices/
│       ├── cartSlice.ts        # Cart state management
│       ├── wishlistSlice.ts    # Wishlist state management
│       ├── authSlice.ts        # Authentication state
│       └── currencySlice.ts    # Currency state
└── components/ui/              # shadcn/ui components

\`\`\`

## Getting Started

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd niora-jewelry
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   Navigate to `http://localhost:3000`

## Usage

### Authentication
- **Login**: Navigate to `/login` with email and password
- **Signup**: Create a new account at `/signup`
- Credentials are mocked for demo purposes

### Shopping
1. Browse products on the homepage or use the search feature at `/search`
2. Filter by category, shape, and metal type
3. Click on a product to view details and customize
4. Add items to cart with selected attributes
5. View cart at `/cart` and proceed to checkout

### Wishlist
- Click the heart icon on any product to add to wishlist
- View all wishlisted items at `/wishlist`
- Add wishlisted items directly to cart

### Currency Conversion
- Select your preferred currency from the dropdown in the header
- All prices update dynamically
- Selection is saved to localStorage

### Newsletter
- Enter your email in the footer subscription form
- Receive confirmation message upon successful subscription

## State Management

### Redux Store Structure

\`\`\`typescript
{
  cart: {
    items: CartItem[],
    total: number
  },
  wishlist: {
    items: WishlistItem[]
  },
  auth: {
    user: User | null,
    isAuthenticated: boolean,
    token: string | null
  },
  currency: {
    code: string,
    symbol: string,
    rate: number,
    country: string
  }
}
\`\`\`

## Data Persistence

- **Cart**: Persisted in localStorage for both logged-in and guest users
- **Wishlist**: Persisted in localStorage for both logged-in and guest users
- **Authentication**: Token stored in localStorage
- **Currency**: Selected currency saved to localStorage

## API Integration

The application is currently using mocked data. To integrate with real APIs:

1. **Update cart endpoints** in `lib/slices/cartSlice.ts`
2. **Update authentication** in `app/login/page.tsx` and `app/signup/page.tsx`
3. **Update product search** in `app/search/page.tsx`
4. **Configure Axios** in a new `lib/api.ts` file

Example Axios setup:
\`\`\`typescript
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
\`\`\`

## Customization

### Colors & Theme
Edit `app/globals.css` to customize the color palette:
- `--accent`: Primary brand color (currently warm amber)
- `--foreground`: Text color
- `--background`: Background color
- `--muted`: Secondary background

### Products
Update product data in component files:
- `components/sections/featured-products.tsx`
- `app/search/page.tsx`
- `app/product/[id]/page.tsx`

### Navigation Links
Update navigation items in `components/header.tsx` and `components/footer.tsx`

## Performance Optimizations

- Image optimization with Next.js Image component
- Debounced search to prevent excessive API calls
- Lazy loading for sections
- CSS-in-JS with Tailwind for minimal bundle size
- Redux for efficient state management

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Real API integration
- [ ] Payment gateway integration (Stripe)
- [ ] User account dashboard
- [ ] Order history
- [ ] Product reviews and ratings
- [ ] Advanced filtering and sorting
- [ ] Inventory management
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Analytics integration

## Troubleshooting

### Cart not persisting
- Check if localStorage is enabled in browser
- Clear browser cache and try again

### Currency not updating
- Ensure currency selector is visible in header
- Check localStorage for saved currency

### Authentication issues
- Clear localStorage and try logging in again
- Check browser console for error messages

## Support

For issues or questions, please open an issue in the repository.

## License

This project is licensed under the MIT License.

---

**Built with ❤️ for luxury jewelry enthusiasts**
