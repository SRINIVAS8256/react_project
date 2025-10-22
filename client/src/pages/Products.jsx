import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/cartSlice";
import { plants, categories } from "@/data/plants";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";

export default function Products() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [addedItems, setAddedItems] = useState(new Set());

  const filteredPlants = selectedCategory
    ? plants.filter((plant) => plant.category === selectedCategory)
    : plants;

  const handleAddToCart = (plant) => {
    dispatch(
      addToCart({
        id: plant.id,
        name: plant.name,
        price: plant.price,
        thumbnail: plant.thumbnail,
      })
    );
    setAddedItems((prev) => new Set(prev).add(plant.id));
  };

  const isItemInCart = (plantId) => {
    return cartItems.some((item) => item.id === plantId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Our Plants</h1>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className={selectedCategory === null ? "bg-green-600 hover:bg-green-700" : ""}
            >
              All Plants
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-green-600 hover:bg-green-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlants.map((plant) => (
            <Card key={plant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden bg-gray-200">
                <img
                  src={plant.thumbnail}
                  alt={plant.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{plant.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{plant.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">${plant.price.toFixed(2)}</span>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {plant.category}
                  </span>
                </div>
                <Button
                  onClick={() => handleAddToCart(plant)}
                  disabled={isItemInCart(plant.id)}
                  className={`w-full ${
                    isItemInCart(plant.id)
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {isItemInCart(plant.id) ? "Added to Cart" : "Add to Cart"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}

