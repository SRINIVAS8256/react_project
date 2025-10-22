import { Link } from "wouter";
import { ShoppingCart } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";

export default function Header() {
  const totalItems = useAppSelector((state) => state.cart.totalItems);

  return (
    <header className="bg-green-50 border-b border-green-200 sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-green-700 hover:text-green-800 transition-colors">
          🌿 Plant Shop
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/" className="text-gray-700 hover:text-green-700 font-medium transition-colors">
            Home
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-green-700 font-medium transition-colors">
            Products
          </Link>

          <Link href="/cart" className="relative">
            <Button variant="outline" size="icon" className="relative">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

