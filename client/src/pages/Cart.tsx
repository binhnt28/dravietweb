import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/components/CartProvider";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, totalAmount, isLoading } = useCart();
  const [updatingItems, setUpdatingItems] = useState<Set<string>>(new Set());

  const handleUpdateQuantity = async (itemId: string, newQuantity: number) => {
    setUpdatingItems(prev => new Set(prev).add(itemId));
    try {
      await updateQuantity(itemId, newQuantity);
    } finally {
      setUpdatingItems(prev => {
        const next = new Set(prev);
        next.delete(itemId);
        return next;
      });
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    setUpdatingItems(prev => new Set(prev).add(itemId));
    try {
      await removeFromCart(itemId);
    } finally {
      setUpdatingItems(prev => {
        const next = new Set(prev);
        next.delete(itemId);
        return next;
      });
    }
  };

  const shippingFee = totalAmount >= 1000000 ? 0 : 50000;
  const finalTotal = totalAmount + shippingFee;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-8"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" data-testid="cart-page">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/products">
          <Button variant="ghost" size="icon" data-testid="button-back-to-products">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-serif font-bold text-foreground">
          Giỏ hàng ({cartItems.length})
        </h1>
      </div>

      {cartItems.length === 0 ? (
        <Card className="text-center py-12" data-testid="empty-cart">
          <CardContent>
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Giỏ hàng trống</h2>
            <p className="text-muted-foreground mb-6">
              Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy khám phá các sản phẩm yến sào cao cấp của chúng tôi.
            </p>
            <Link href="/products">
              <Button size="lg" className="gold-gradient text-primary-foreground" data-testid="button-shop-now">
                Mua sắm ngay
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4" data-testid="cart-items">
            {cartItems.map((item) => {
              const price = parseFloat(item.product.price);
              const itemTotal = price * item.quantity;
              const isUpdating = updatingItems.has(item.id);

              return (
                <Card key={item.id} className={`transition-opacity ${isUpdating ? 'opacity-50' : ''}`} data-testid={`cart-item-${item.id}`}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Link href={`/products/${item.product.slug}`}>
                        <img
                          src={item.product.images?.[0] || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"}
                          alt={item.product.name}
                          className="w-24 h-24 object-cover rounded-lg"
                          data-testid={`cart-item-image-${item.id}`}
                        />
                      </Link>
                      
                      <div className="flex-1">
                        <Link href={`/products/${item.product.slug}`}>
                          <h3 className="font-semibold text-lg hover:text-primary transition-colors" data-testid={`cart-item-name-${item.id}`}>
                            {item.product.name}
                          </h3>
                        </Link>
                        
                        <p className="text-muted-foreground text-sm mb-2" data-testid={`cart-item-description-${item.id}`}>
                          {item.product.shortDescription}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-primary" data-testid={`cart-item-price-${item.id}`}>
                              {price.toLocaleString()} VND
                            </span>
                            {item.product.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                {parseFloat(item.product.originalPrice).toLocaleString()} VND
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-3">
                            {/* Quantity Controls */}
                            <div className="flex items-center border rounded-lg">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1 || isUpdating}
                                className="h-8 w-8"
                                data-testid={`button-decrease-${item.id}`}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="px-3 py-1 font-medium" data-testid={`quantity-${item.id}`}>
                                {item.quantity}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                disabled={isUpdating || item.quantity >= (item.product.stockQuantity || 99)}
                                className="h-8 w-8"
                                data-testid={`button-increase-${item.id}`}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                            
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveItem(item.id)}
                              disabled={isUpdating}
                              className="text-destructive hover:text-destructive h-8 w-8"
                              data-testid={`button-remove-${item.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="text-right mt-2">
                          <span className="font-semibold" data-testid={`item-total-${item.id}`}>
                            Thành tiền: {itemTotal.toLocaleString()} VND
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4" data-testid="order-summary">
              <CardHeader>
                <CardTitle>Tóm tắt đơn hàng</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Tạm tính:</span>
                  <span data-testid="subtotal">{totalAmount.toLocaleString()} VND</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Phí vận chuyển:</span>
                  <span data-testid="shipping-fee">
                    {shippingFee === 0 ? 'Miễn phí' : `${shippingFee.toLocaleString()} VND`}
                  </span>
                </div>
                
                {totalAmount < 1000000 && shippingFee > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Mua thêm {(1000000 - totalAmount).toLocaleString()} VND để được miễn phí vận chuyển
                  </p>
                )}
                
                <Separator />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Tổng cộng:</span>
                  <span className="text-primary" data-testid="total-amount">
                    {finalTotal.toLocaleString()} VND
                  </span>
                </div>
                
                <Link href="/checkout">
                  <Button 
                    size="lg" 
                    className="w-full gold-gradient text-primary-foreground hover:shadow-lg"
                    data-testid="button-checkout"
                  >
                    Tiến hành thanh toán
                  </Button>
                </Link>
                
                <Link href="/products">
                  <Button variant="outline" size="lg" className="w-full" data-testid="button-continue-shopping">
                    Tiếp tục mua sắm
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
