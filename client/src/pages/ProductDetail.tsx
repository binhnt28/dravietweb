import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/components/CartProvider";
import { useToast } from "@/hooks/use-toast";
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Minus, 
  Plus, 
  Share, 
  Shield, 
  Truck, 
  RotateCcw,
  ChevronLeft,
  MapPin,
  Award,
  Leaf
} from "lucide-react";
import { type Product } from "@shared/schema";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ["/api/products", slug],
    enabled: !!slug,
  });

  const handleAddToCart = async () => {
    if (!product) return;
    
    try {
      await addToCart(product.id, quantity);
      toast({
        title: "Thành công",
        description: `Đã thêm ${quantity} sản phẩm vào giỏ hàng`,
      });
    } catch (error) {
      toast({
        title: "Lỗi",
        description: "Không thể thêm sản phẩm vào giỏ hàng",
        variant: "destructive",
      });
    }
  };

  const increaseQuantity = () => {
    if (product && quantity < (product.stockQuantity || 99)) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Skeleton className="w-full h-96 rounded-lg mb-4" />
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="w-full h-20 rounded" />
              ))}
            </div>
          </div>
          <div>
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-6" />
            <Skeleton className="h-10 w-1/3 mb-6" />
            <Skeleton className="h-20 w-full mb-6" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="text-center py-12">
          <CardContent>
            <h2 className="text-2xl font-bold mb-4">Không tìm thấy sản phẩm</h2>
            <p className="text-muted-foreground mb-6">
              Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
            </p>
            <Link href="/products">
              <Button>Quay lại danh sách sản phẩm</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const price = parseFloat(product.price);
  const originalPrice = product.originalPrice ? parseFloat(product.originalPrice) : null;
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const images = product.images && product.images.length > 0 ? product.images : [
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  ];

  const categoryNames = {
    raw_nest: 'Yến thô nguyên tổ',
    refined_nest: 'Yến tinh chế',
    pre_cooked: 'Yến chưng sẵn',
    gift_combo: 'Combo quà tặng'
  };

  return (
    <div className="container mx-auto px-4 py-8" data-testid="product-detail">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Trang chủ</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-foreground">Sản phẩm</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div data-testid="product-images">
          <div className="relative mb-4">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
              data-testid="main-product-image"
            />
            {discount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute top-4 left-4"
                data-testid="discount-badge"
              >
                -{discount}%
              </Badge>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-white/80 hover:bg-white"
              data-testid="button-wishlist"
            >
              <Heart className="w-5 h-5" />
            </Button>
          </div>
          
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative overflow-hidden rounded border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-border'
                  }`}
                  data-testid={`thumbnail-${index}`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div data-testid="product-info">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" data-testid="category-badge">
              {categoryNames[product.category]}
            </Badge>
            {product.featured && (
              <Badge className="bg-primary" data-testid="featured-badge">
                Bán chạy
              </Badge>
            )}
            {!product.inStock && (
              <Badge variant="destructive" data-testid="out-of-stock-badge">
                Hết hàng
              </Badge>
            )}
          </div>

          <h1 className="text-3xl font-serif font-bold text-foreground mb-4" data-testid="product-title">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-muted-foreground" data-testid="rating-info">
              (4.9 • 128 đánh giá)
            </span>
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-4 mb-2">
              <span className="text-3xl font-bold text-primary" data-testid="product-price">
                {price.toLocaleString()} VND
              </span>
              {originalPrice && (
                <span className="text-xl text-muted-foreground line-through" data-testid="original-price">
                  {originalPrice.toLocaleString()} VND
                </span>
              )}
            </div>
            {discount > 0 && (
              <p className="text-green-600 font-semibold" data-testid="savings">
                Tiết kiệm {((originalPrice! - price)).toLocaleString()} VND ({discount}%)
              </p>
            )}
          </div>

          {product.shortDescription && (
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="short-description">
              {product.shortDescription}
            </p>
          )}

          {/* Product Details */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {product.weight && (
              <div className="flex items-center gap-2">
                <span className="font-medium">Trọng lượng:</span>
                <span data-testid="product-weight">{product.weight}</span>
              </div>
            )}
            {product.origin && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Xuất xứ:</span>
                <span data-testid="product-origin">{product.origin}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="font-medium">Tình trạng:</span>
              <span className={product.inStock ? "text-green-600" : "text-red-600"} data-testid="stock-status">
                {product.inStock ? 'Còn hàng' : 'Hết hàng'}
              </span>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-medium">Số lượng:</span>
            <div className="flex items-center border rounded-lg">
              <Button
                variant="ghost"
                size="icon"
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
                data-testid="button-decrease-quantity"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="px-4 py-2 font-medium" data-testid="quantity-display">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={increaseQuantity}
                disabled={!product.inStock || quantity >= (product.stockQuantity || 99)}
                data-testid="button-increase-quantity"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {product.stockQuantity && product.stockQuantity <= 10 && (
              <span className="text-orange-600 text-sm">
                Chỉ còn {product.stockQuantity} sản phẩm
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 gold-gradient text-primary-foreground hover:shadow-lg"
              data-testid="button-add-to-cart"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Thêm vào giỏ hàng
            </Button>
            <Button variant="outline" size="lg" data-testid="button-share">
              <Share className="w-5 h-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 border rounded-lg">
              <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Bảo hành chất lượng</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Truck className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Giao hàng nhanh</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <RotateCcw className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Đổi trả dễ dàng</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description" data-testid="tab-description">Mô tả</TabsTrigger>
            <TabsTrigger value="benefits" data-testid="tab-benefits">Công dụng</TabsTrigger>
            <TabsTrigger value="usage" data-testid="tab-usage">Cách sử dụng</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="prose max-w-none" data-testid="product-description">
                  {product.description ? (
                    <div dangerouslySetInnerHTML={{ __html: product.description.replace(/\n/g, '<br>') }} />
                  ) : (
                    <p>Thông tin mô tả sản phẩm sẽ được cập nhật sớm.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="benefits" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div data-testid="product-benefits">
                  {product.benefits && product.benefits.length > 0 ? (
                    <ul className="space-y-3">
                      {product.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Award className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Bổ dưỡng và tăng cường sức khỏe tổng thể</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Cải thiện hệ miễn dịch và sức đề kháng</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Làm đẹp da và chống lão hóa</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Hỗ trợ tiêu hóa và tăng cường trí nhớ</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="usage" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div data-testid="product-usage">
                  {product.usage ? (
                    <div dangerouslySetInnerHTML={{ __html: product.usage.replace(/\n/g, '<br>') }} />
                  ) : (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg">Hướng dẫn sử dụng:</h4>
                      <ol className="list-decimal list-inside space-y-2">
                        <li>Ngâm yến sào trong nước ấm khoảng 2-3 giờ</li>
                        <li>Làm sạch các tạp chất và lông vũ (nếu có)</li>
                        <li>Đun cách thủy trong 30-45 phút</li>
                        <li>Thêm đường phèn hoặc mật ong theo khẩu vị</li>
                        <li>Dùng nóng hoặc để nguội đều được</li>
                      </ol>
                      <p className="text-muted-foreground mt-4">
                        <strong>Lưu ý:</strong> Nên dùng vào buổi sáng sớm hoặc tối trước khi ngủ để đạt hiệu quả tốt nhất.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
