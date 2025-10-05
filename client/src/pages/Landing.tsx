import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Crown, Play, ShoppingCart, Star, Tag, Truck, Shield, Headphones } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  const categories = [
    {
      name: "Yến Thô",
      description: "Nguyên tổ tự nhiên",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Yến Tinh Chế", 
      description: "Chế biến sạch sẽ",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Yến Chưng",
      description: "Sẵn sàng thưởng thức", 
      image: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Combo Quà",
      description: "Hộp quà cao cấp",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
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
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="hero-gradient py-16 md:py-24" data-testid="landing-hero">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <img 
                  src="/Logo_1759215530306.jpg" 
                  alt="Khang Long Việt - Dra Viet Co.,Ltd" 
                  className="h-16 w-auto"
                />
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
                Yến Sào
                <span className="text-primary"> Cao Cấp</span>
                <br />Từ Thiên Nhiên
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Sản phẩm yến sào nguyên chất 100%, được khai thác từ những hang động tự nhiên, 
                mang đến cho bạn nguồn dinh dưỡng quý giá và sức khỏe tối ưu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleLogin}
                  size="lg" 
                  className="gold-gradient text-primary-foreground hover:shadow-lg"
                  data-testid="button-get-started"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Bắt đầu mua sắm
                </Button>
                <Button variant="outline" size="lg" data-testid="button-watch-video">
                  <Play className="w-5 h-5 mr-2" />
                  Xem video giới thiệu
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Premium bird's nest products"
                className="rounded-2xl shadow-2xl w-full"
                data-testid="hero-image"
              />
              <Card className="absolute -bottom-6 -left-6 p-6 shadow-lg">
                <CardContent className="p-0">
                  <div className="flex items-center">
                    <div className="text-3xl font-bold text-primary">100%</div>
                    <div className="ml-3">
                      <div className="font-semibold">Nguyên chất</div>
                      <div className="text-sm text-muted-foreground">Không pha trộn</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Category Preview */}
      <section className="py-16 bg-card" data-testid="landing-categories">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Danh Mục Sản Phẩm
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Khám phá bộ sưu tập yến sào cao cấp với đa dạng loại sản phẩm phù hợp mọi nhu cầu
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <div key={category.name} className="group cursor-pointer" data-testid={`category-preview-${category.name}`}>
                <div className="relative overflow-hidden rounded-xl bg-muted">
                  <img 
                    src={category.image}
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="text-xl font-semibold mb-1">{category.name}</h4>
                    <p className="text-sm opacity-90">{category.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-background" data-testid="landing-features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Tại Sao Chọn Chúng Tôi
            </h3>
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
                <h4 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card" data-testid="landing-testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Khách Hàng Nói Gì
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hàng nghìn khách hàng đã tin tưởng và hài lòng với sản phẩm của chúng tôi
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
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

            <Card className="p-6">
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

            <Card className="p-6">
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
          </div>
          
          <div className="text-center mt-12">
            <div className="flex items-center justify-center space-x-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary">2,500+</div>
                <div className="text-muted-foreground">Khách hàng hài lòng</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div>
                <div className="text-3xl font-bold text-primary">4.9/5</div>
                <div className="text-muted-foreground">Đánh giá trung bình</div>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div>
                <div className="text-3xl font-bold text-primary">98%</div>
                <div className="text-muted-foreground">Tỷ lệ hài lòng</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent" data-testid="landing-cta">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
              Bắt Đầu Hành Trình Chăm Sóc Sức Khỏe
            </h3>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Đăng nhập để khám phá bộ sưu tập yến sào cao cấp và nhận ưu đãi đặc biệt dành cho thành viên mới
            </p>
            <Button 
              onClick={handleLogin}
              size="lg"
              className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-8 py-4 font-semibold"
              data-testid="button-login-cta"
            >
              Đăng nhập ngay
            </Button>
            <p className="text-sm text-primary-foreground/60 mt-4">
              Hoàn toàn miễn phí • Không spam • Bảo mật thông tin
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
