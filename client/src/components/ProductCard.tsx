import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingCart, Star, Plus } from "lucide-react";
import { type Product } from "@shared/schema";
import { useCart } from "@/components/CartProvider";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  const price = parseFloat(product.price);
  const originalPrice = product.originalPrice ? parseFloat(product.originalPrice) : null;
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      await addToCart(product.id, 1);
      onAddToCart?.(product.id);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getImageUrl = (images: string[] | null) => {
    if (!images || images.length === 0) {
      return "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300";
    }
    return images[0];
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1" data-testid={`card-product-${product.id}`}>
      <div className="relative">
        <Link href={`/products/${product.slug}`}>
          <img
            src={getImageUrl(product.images)}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-product-${product.id}`}
          />
        </Link>
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.featured && (
            <Badge className="bg-primary text-primary-foreground" data-testid={`badge-featured-${product.id}`}>
              Bán chạy
            </Badge>
          )}
          {discount > 0 && (
            <Badge variant="destructive" data-testid={`badge-discount-${product.id}`}>
              -{discount}%
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="secondary" data-testid={`badge-out-of-stock-${product.id}`}>
              Hết hàng
            </Badge>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 bg-white/80 hover:bg-white text-foreground"
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart className="w-4 h-4" />
        </Button>
      </div>

      <CardContent className="p-6">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-xl font-semibold text-foreground mb-2 hover:text-primary transition-colors" data-testid={`title-product-${product.id}`}>
            {product.name}
          </h3>
        </Link>
        
        <p className="text-muted-foreground mb-4 line-clamp-2" data-testid={`description-product-${product.id}`}>
          {product.shortDescription || product.description}
        </p>

        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="text-muted-foreground ml-2 text-sm" data-testid={`rating-product-${product.id}`}>
            (5.0 đánh giá)
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary" data-testid={`price-product-${product.id}`}>
              {price.toLocaleString()} VND
            </span>
            {originalPrice && (
              <span className="text-muted-foreground line-through" data-testid={`original-price-product-${product.id}`}>
                {originalPrice.toLocaleString()} VND
              </span>
            )}
          </div>
          {discount > 0 && (
            <span className="text-green-600 font-semibold" data-testid={`discount-text-product-${product.id}`}>
              -{discount}%
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock || isLoading}
            className="flex-1 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-md"
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {isLoading ? "Đang thêm..." : "Mua ngay"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleAddToCart}
            disabled={!product.inStock || isLoading}
            data-testid={`button-quick-add-${product.id}`}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
