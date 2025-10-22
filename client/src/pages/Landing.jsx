import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-emerald-50">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl w-full">
          {/* Left side - Background image */}
          <div className="relative h-96 md:h-full rounded-lg overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&h=600&fit=crop"
              alt="Beautiful indoor plants"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Right side - Company info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-green-900">
                Welcome to Plant Shop
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                Discover the perfect houseplants to transform your living space. Our carefully curated
                collection features a wide variety of indoor plants, from low-maintenance succulents to
                stunning tropical varieties. Whether you're a seasoned plant parent or just starting your
                green journey, we have something special for everyone.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                At Plant Shop, we believe that plants bring life, beauty, and fresh air to any home. Each
                plant is carefully selected and nurtured to ensure it arrives in perfect condition. Start
                exploring our collection today and find your next favorite plant!
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Company Name:</span> Plant Shop Co.
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Founded:</span> 2024
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Mission:</span> Bringing nature closer to homes
              </p>
            </div>

            <Link href="/products" asChild>
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

