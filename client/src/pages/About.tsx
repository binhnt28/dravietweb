import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, 
  Award, 
  Shield, 
  Users, 
  MapPin, 
  Calendar,
  Leaf,
  Heart,
  Star,
  CheckCircle
} from "lucide-react";

export default function About() {
  const milestones = [
    {
      year: "2015",
      title: "Thành lập công ty",
      description: "Khởi đầu với tầm nhìn mang yến sào chất lượng cao đến mọi gia đình Việt"
    },
    {
      year: "2018", 
      title: "Mở rộng sản xuất",
      description: "Đầu tư trang thiết bị hiện đại, quy trình sản xuất đạt chuẩn quốc tế"
    },
    {
      year: "2020",
      title: "Chứng nhận chất lượng",
      description: "Đạt chứng nhận ISO 22000, HACCP và các tiêu chuẩn an toàn thực phẩm"
    },
    {
      year: "2024",
      title: "Thương hiệu hàng đầu",
      description: "Trở thành một trong những thương hiệu yến sào uy tín nhất Việt Nam"
    }
  ];

  const processes = [
    {
      step: "01",
      title: "Khai thác tự nhiên",
      description: "Thu hoạch yến từ những hang động tự nhiên ở các đảo xa, đảm bảo chất lượng nguyên bản",
      icon: MapPin
    },
    {
      step: "02", 
      title: "Sơ chế sạch sẽ",
      description: "Làm sạch thủ công tỉ mỉ, loại bỏ tạp chất nhưng vẫn giữ nguyên cấu trúc tổ yến",
      icon: Leaf
    },
    {
      step: "03",
      title: "Kiểm tra chất lượng", 
      description: "Quy trình kiểm định nghiêm ngặt, đảm bảo từng sản phẩm đều đạt tiêu chuẩn cao nhất",
      icon: Shield
    },
    {
      step: "04",
      title: "Đóng gói bảo quản",
      description: "Sử dụng công nghệ bảo quản hiện đại, giữ nguyên dinh dưỡng và hương vị tự nhiên",
      icon: Award
    }
  ];

  const certifications = [
    {
      name: "ISO 22000",
      description: "Hệ thống quản lý an toàn thực phẩm",
      icon: Shield
    },
    {
      name: "HACCP",
      description: "Phân tích mối nguy và điểm kiểm soát tới hạn",
      icon: CheckCircle
    },
    {
      name: "FDA",
      description: "Chứng nhận của Cục Quản lý Thực phẩm và Dược phẩm",
      icon: Award
    },
    {
      name: "Organic",
      description: "Sản phẩm hữu cơ được chứng nhận",
      icon: Leaf
    }
  ];

  return (
    <div data-testid="about-page">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-background to-muted" data-testid="about-hero">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Crown className="w-10 h-10 text-primary" />
                <Badge className="bg-primary text-primary-foreground px-4 py-2">
                  Thương hiệu uy tín
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-6">
                Câu Chuyện Về
                <span className="text-primary"> Khang Long Việt</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Từ năm 2015, chúng tôi đã không ngừng nỗ lực để mang đến những sản phẩm yến sào chất lượng cao nhất, 
                với cam kết về nguồn gốc tự nhiên và quy trình sản xuất khoa học.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-years">9+</div>
                  <div className="text-muted-foreground">Năm kinh nghiệm</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-customers">10,000+</div>
                  <div className="text-muted-foreground">Khách hàng tin tưởng</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-products">50+</div>
                  <div className="text-muted-foreground">Sản phẩm chất lượng</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/hop-yen.jpg"
                alt="Yến sào cao cấp Khang Long Việt - Hộp quà tặng sang trọng"
                className="rounded-2xl shadow-2xl w-full"
                data-testid="about-hero-image"
              />
              <Card className="absolute -bottom-6 -right-6 p-4 shadow-lg bg-primary text-primary-foreground">
                <CardContent className="p-0 text-center">
                  <div className="flex items-center gap-2">
                    <Heart className="w-6 h-6" />
                    <div>
                      <div className="font-bold">100% Tự nhiên</div>
                      <div className="text-sm opacity-90">Không hóa chất</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-card" data-testid="mission-vision">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">Sứ Mệnh</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="mission-text">
                  Mang đến cho mọi gia đình Việt Nam những sản phẩm yến sào chất lượng cao nhất, 
                  góp phần nâng cao sức khỏe và chất lượng cuộc sống. Chúng tôi cam kết bảo tồn 
                  và phát triển nguồn tài nguyên quý báu này một cách bền vững.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">Tầm Nhìn</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="vision-text">
                  Trở thành thương hiệu yến sào hàng đầu Việt Nam và khu vực, được khách hàng 
                  tin tưởng bởi chất lượng vượt trội và dịch vụ tận tâm. Phát triển thành 
                  tập đoàn đa ngành nghề trong lĩnh vực chăm sóc sức khỏe tự nhiên.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 bg-background" data-testid="company-timeline">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Hành Trình Phát Triển
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Những dấu mốc quan trọng trong quá trình xây dựng và phát triển thương hiệu
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <Card key={milestone.year} className="relative overflow-hidden" data-testid={`milestone-${index}`}>
                <CardContent className="p-6">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {milestone.year.slice(-2)}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary" data-testid={`milestone-year-${index}`}>
                        {milestone.year}
                      </div>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2" data-testid={`milestone-title-${index}`}>
                    {milestone.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`milestone-description-${index}`}>
                    {milestone.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Production Process */}
      <section className="py-16 bg-card" data-testid="production-process">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Quy Trình Sản Xuất
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Từ khâu khai thác đến sản phẩm hoàn thiện, mọi công đoạn đều được kiểm soát chặt chẽ
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processes.map((process, index) => {
              const Icon = process.icon;
              return (
                <div key={process.step} className="text-center" data-testid={`process-${index}`}>
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {process.step}
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-3" data-testid={`process-title-${index}`}>
                    {process.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`process-description-${index}`}>
                    {process.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Certifications */}
      <section className="py-16 bg-background" data-testid="quality-certifications">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Chứng Nhận Chất Lượng
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Các chứng nhận uy tín quốc tế khẳng định chất lượng và an toàn sản phẩm
            </p>
          </div>

          {/* Product Certification Document */}
          <div className="mb-12">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img 
                  src="/cong-bo-san-pham.jpg"
                  alt="Giấy công bố sản phẩm Yến sào Khang Long Việt"
                  className="w-full h-auto"
                  data-testid="product-certification-document"
                />
              </CardContent>
            </Card>
            <p className="text-center text-muted-foreground mt-4">
              Giấy công bố sản phẩm đạt chuẩn chất lượng và an toàn thực phẩm
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <Card key={cert.name} className="text-center p-6 hover:shadow-lg transition-shadow" data-testid={`certification-${index}`}>
                  <CardContent className="p-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-2" data-testid={`cert-name-${index}`}>
                      {cert.name}
                    </h4>
                    <p className="text-muted-foreground text-sm" data-testid={`cert-description-${index}`}>
                      {cert.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section className="py-16 bg-card" data-testid="product-gallery">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Hình Ảnh Sản Phẩm Thực Tế
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Các sản phẩm yến sào cao cấp của Khang Long Việt
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow" data-testid="gallery-image-0">
              <CardContent className="p-0">
                <img 
                  src="/hu-yen.jpg"
                  alt="Hũ yến sào cao cấp Khang Long Việt"
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-foreground">Hũ Yến Sào Cao Cấp</h4>
                  <p className="text-sm text-muted-foreground mt-1">Yến tinh chế đóng hũ sang trọng</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow" data-testid="gallery-image-1">
              <CardContent className="p-0">
                <img 
                  src="/san-pham-1.jpg"
                  alt="Sản phẩm yến sào Khang Long Việt"
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-foreground">Yến Sào Nguyên Tổ</h4>
                  <p className="text-sm text-muted-foreground mt-1">Tổ yến nguyên chất 100%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow" data-testid="gallery-image-2">
              <CardContent className="p-0">
                <img 
                  src="/san-pham-2.jpg"
                  alt="Yến chưng sẵn Khang Long Việt"
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-foreground">Yến Chưng Sẵn</h4>
                  <p className="text-sm text-muted-foreground mt-1">Tiện lợi, giữ nguyên dưỡng chất</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground" data-testid="team-values">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Giá Trị Cốt Lõi
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Những nguyên tắc định hướng mọi hoạt động của chúng tôi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="value-quality">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-4">Chất Lượng Tối Ưu</h4>
              <p className="opacity-90 leading-relaxed">
                Luôn đặt chất lượng sản phẩm lên hàng đầu, không ngừng cải tiến và hoàn thiện quy trình sản xuất
              </p>
            </div>

            <div className="text-center" data-testid="value-trust">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-4">Uy Tín Minh Bạch</h4>
              <p className="opacity-90 leading-relaxed">
                Xây dựng niềm tin với khách hàng thông qua sự minh bạch trong nguồn gốc và quy trình sản xuất
              </p>
            </div>

            <div className="text-center" data-testid="value-service">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-4">Dịch Vụ Tận Tâm</h4>
              <p className="opacity-90 leading-relaxed">
                Đặt khách hàng làm trung tâm, cung cấp dịch vụ chăm sóc tận tình và chu đáo nhất
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
