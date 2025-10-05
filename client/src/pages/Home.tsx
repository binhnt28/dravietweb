import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import { 
  Play, 
  ShoppingCart, 
  Gift, 
  Heart, 
  Tag,
  Truck,
  Shield,
  Headphones,
  Star
} from "lucide-react";
import { type Product, type Testimonial } from "@shared/schema";

export default function Home() {
  const { data: featuredProducts = [] } = useQuery({
    queryKey: ["/api/products", { featured: true, limit: 6 }],
  });

  const { data: testimonials = [] } = useQuery({
    queryKey: ["/api/testimonials", { approved: true, featured: true }],
  });

  const categories = [
    {
      name: "Yến Thô",
      description: "Nguyên tổ tự nhiên",
      category: "raw_nest",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Yến Tinh Chế",
      description: "Chế biến sạch sẽ",
      category: "refined_nest",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Yến Chưng",
      description: "Sẵn sàng thưởng thức",
      category: "pre_cooked",
      image: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Combo Quà",
      description: "Hộp quà cao cấp",
      category: "gift_combo",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ];

  const combos = [
    {
      name: "Combo Gia Đình",
      description: "Trọn bộ sản phẩm cho cả gia đình",
      price: 5800000,
      originalPrice: 7200000,
      savings: 1400000,
      items: [
        { name: "2x Yến Cao Cấp", image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150" },
        { name: "6x Yến Chưng", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150" },
        { name: "1x Yến Tinh Chế", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150" }
      ]
    },
    {
      name: "Combo Sức Khỏe",
      description: "Dành cho người cần bổ dưỡng",
      price: 3200000,
      originalPrice: 3800000,
      savings: 600000,
      items: [
        { name: "1x Yến Nguyên Tổ", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150" },
        { name: "10x Yến Chưng Mini", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150" }
      ]
    }
  ];

  const features = [
    {
      icon: Tag,
      title: "100% Nguyên Chất",
      description: "Không pha trộn, không chất bảo quản, đảm bảo nguồn gốc tự nhiên"
    },
    {
      icon: Truck,
      title: "Giao Hàng Nhanh",
      description: "Giao hàng trong 2-4h tại TP.HCM, 1-2 ngày toàn quốc"
    },
    {
      icon: Shield,
      title: "Bảo Hành Chất Lượng",
      description: "Hoàn tiền 100% nếu sản phẩm không đúng cam kết"
    },
    {
      icon: Headphones,
      title: "Hỗ Trợ 24/7",
      description: "Đội ngũ tư vấn chuyên nghiệp, hỗ trợ khách hàng mọi lúc"
    }
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative" data-testid="hero-section">
        <img 
          src="/Baner_1759215530298.jpg"
          alt="Khang Long Việt - Món quà dành cho nhà quý tộc"
          className="w-full h-auto object-cover"
          data-testid="hero-banner"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-lg">
                Khang Long Việt
                <br />
                <span className="text-amber-300">Món Quà Dành Cho Nhà Quý Tộc</span>
                <br />
                <span className="text-lg md:text-xl text-amber-100">THE PREMIUM FOR THE NOBLE</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed drop-shadow-md">
                Sản phẩm yến sào nguyên chất 100%, được khai thác từ thiên nhiên, 
                mang đến nguồn dinh dưỡng quý giá cho sức khỏe của bạn.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white shadow-lg" data-testid="button-shop-now">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Mua ngay
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary" data-testid="button-watch-video">
                  <Play className="w-5 h-5 mr-2" />
                  Xem video
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="py-16 bg-card" data-testid="category-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Danh Mục Sản Phẩm
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Khám phá bộ sưu tập yến sào cao cấp với đa dạng loại sản phẩm phù hợp mọi nhu cầu
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <Link key={category.category} href={`/products?category=${category.category}`}>
                <div className="group cursor-pointer" data-testid={`category-${category.category}`}>
                  <div className="relative overflow-hidden rounded-xl bg-muted">
                    <img 
                      src={category.image}
                      alt={category.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-testid={`category-image-${category.category}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-semibold mb-1" data-testid={`category-name-${category.category}`}>{category.name}</h3>
                      <p className="text-sm opacity-90" data-testid={`category-description-${category.category}`}>{category.description}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-background" data-testid="featured-products-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Sản Phẩm Nổi Bật
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Những sản phẩm yến sào được khách hàng tin tưởng và lựa chọn nhiều nhất
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.products?.slice(0, 6).map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/products">
              <Button variant="outline" size="lg" data-testid="button-view-all-products">
                Xem thêm sản phẩm
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Combos */}
      <section className="py-16 bg-card" data-testid="combo-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Combo Khuyến Mãi
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tiết kiệm hơn với các gói combo được thiết kế đặc biệt
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {combos.map((combo, index) => (
              <Card key={combo.name} className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20" data-testid={`combo-${index}`}>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-foreground mb-2" data-testid={`combo-name-${index}`}>{combo.name}</h3>
                      <p className="text-muted-foreground" data-testid={`combo-description-${index}`}>{combo.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary" data-testid={`combo-price-${index}`}>{combo.price.toLocaleString()} VND</div>
                      <div className="text-muted-foreground line-through" data-testid={`combo-original-price-${index}`}>{combo.originalPrice.toLocaleString()} VND</div>
                      <div className="text-green-600 font-semibold" data-testid={`combo-savings-${index}`}>Tiết kiệm {(combo.savings / 1000).toFixed(0)}K</div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    {combo.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="text-center" data-testid={`combo-item-${index}-${itemIndex}`}>
                        <img 
                          src={item.image}
                          alt={item.name}
                          className="w-full h-24 object-cover rounded-lg mb-2"
                          data-testid={`combo-item-image-${index}-${itemIndex}`}
                        />
                        <div className="text-sm font-medium" data-testid={`combo-item-name-${index}-${itemIndex}`}>{item.name}</div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg" data-testid={`button-select-combo-${index}`}>
                    <Gift className="w-4 h-4 mr-2" />
                    Chọn combo này
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-background" data-testid="testimonials-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Khách Hàng Nói Gì
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hàng nghìn khách hàng đã tin tưởng và hài lòng với sản phẩm của chúng tôi
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.length > 0 ? testimonials.slice(0, 3).map((testimonial: Testimonial) => (
              <Card key={testimonial.id} className="p-6" data-testid={`testimonial-${testimonial.id}`}>
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 text-lg">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`testimonial-content-${testimonial.id}`}>
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    {testimonial.imageUrl && (
                      <img 
                        src={testimonial.imageUrl}
                        alt={testimonial.customerName}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                        data-testid={`testimonial-image-${testimonial.id}`}
                      />
                    )}
                    <div>
                      <div className="font-semibold text-foreground" data-testid={`testimonial-name-${testimonial.id}`}>{testimonial.customerName}</div>
                      <div className="text-sm text-muted-foreground" data-testid={`testimonial-location-${testimonial.id}`}>{testimonial.customerLocation}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )) : (
              // Default testimonials if none in database
              <>
                <Card className="p-6" data-testid="testimonial-default-1">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400 text-lg">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      "Sản phẩm yến sào ở đây thật sự chất lượng, mình đã sử dụng được 3 tháng và cảm thấy sức khỏe 
                      cải thiện rõ rệt. Da dẻ mướt mà hơn, giấc ngủ cũng ngon hơn."
                    </p>
                    <div className="flex items-center">
                      <img 
                        src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&face"
                        alt="Chị Minh Hương"
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div>
                        <div className="font-semibold text-foreground">Chị Minh Hương</div>
                        <div className="text-sm text-muted-foreground">Khách hàng thân thiết</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6" data-testid="testimonial-default-2">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400 text-lg">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      "Đóng gói cẩn thận, giao hàng nhanh. Yến rất sạch sẽ, không có tạp chất. 
                      Vợ tôi đang mang thai rất thích dùng, bổ dưỡng và an toàn."
                    </p>
                    <div className="flex items-center">
                      <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&face"
                        alt="Anh Tuấn Anh"
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div>
                        <div className="font-semibold text-foreground">Anh Tuấn Anh</div>
                        <div className="text-sm text-muted-foreground">Hà Nội</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6" data-testid="testimonial-default-3">
                  <CardContent className="p-0">
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400 text-lg">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      "Lần đầu mua yến ở đây nhưng rất hài lòng. Tư vấn nhiệt tình, sản phẩm đúng như mô tả. 
                      Gia đình tôi sẽ tiếp tục ủng hộ shop lâu dài."
                    </p>
                    <div className="flex items-center">
                      <img 
                        src="https://images.unsplash.com/photo-1559548331-f9cb98001426?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&face"
                        alt="Bà Thanh Hương"
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div>
                        <div className="font-semibold text-foreground">Bà Thanh Hương</div>
                        <div className="text-sm text-muted-foreground">TP.HCM</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
          
          <div className="text-center mt-12">
            <div className="flex items-center justify-center space-x-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary" data-testid="stat-customers">2,500+</div>
                <div className="text-muted-foreground">Khách hàng hài lòng</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div>
                <div className="text-3xl font-bold text-primary" data-testid="stat-rating">4.9/5</div>
                <div className="text-muted-foreground">Đánh giá trung bình</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div>
                <div className="text-3xl font-bold text-primary" data-testid="stat-satisfaction">98%</div>
                <div className="text-muted-foreground">Tỷ lệ hài lòng</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-card" data-testid="features-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Tại Sao Chọn Chúng Tôi
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Những cam kết và đảm bảo chất lượng mà chúng tôi mang đến
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={feature.title} className="text-center" data-testid={`feature-${index}`}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`feature-title-${index}`}>{feature.title}</h3>
                <p className="text-muted-foreground" data-testid={`feature-description-${index}`}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent" data-testid="newsletter-section">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
              Đăng Ký Nhận Tin
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Nhận thông tin về sản phẩm mới, khuyến mãi và kiến thức về yến sào
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 focus:outline-none"
                data-testid="input-newsletter-email"
              />
              <Button className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-6 py-3 font-semibold" data-testid="button-newsletter-subscribe">
                Đăng ký
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/60 mt-4">
              Chúng tôi cam kết bảo mật thông tin của bạn
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
