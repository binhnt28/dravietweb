import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/components/CartProvider";
import { 
  Search, 
  User, 
  ShoppingCart, 
  Menu, 
  Crown,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  MapPin,
  Clock,
  ChevronUp,
  MessageCircle
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { cartCount } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: "Trang chủ", href: "/" },
    { 
      name: "Sản phẩm", 
      href: "/products",
      dropdown: [
        { name: "Yến thô nguyên tổ", href: "/products?category=raw_nest" },
        { name: "Yến tinh chế", href: "/products?category=refined_nest" },
        { name: "Yến chưng sẵn", href: "/products?category=pre_cooked" },
        { name: "Combo quà tặng", href: "/products?category=gift_combo" },
      ]
    },
    { name: "Về chúng tôi", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Liên hệ", href: "/contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm sticky top-0 z-50">
        {/* Top Bar */}
        <div className="hidden md:flex justify-between items-center py-2 px-4 text-sm border-b border-border">
          <div className="text-muted-foreground">
            <Phone className="inline w-4 h-4 mr-2" />
            Hotline: +84 0975110919
            <Mail className="inline w-4 h-4 ml-4 mr-2" />
            info@draviet.vn
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-youtube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex items-center justify-between py-4 px-4">
          <Link href="/" className="flex items-center" data-testid="link-home">
            <img 
              src="/Logo_1759215530306.jpg" 
              alt="Khang Long Việt - Dra Viet Co.,Ltd" 
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <Link 
                  href={item.href} 
                  className="hover:text-primary transition-colors font-medium flex items-center"
                  data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.name}
                </Link>
                {item.dropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-card shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="py-2">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          href={dropdownItem.href}
                          className="block px-4 py-2 hover:bg-muted transition-colors"
                          data-testid={`dropdown-${dropdownItem.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex">
              <Input
                type="search"
                placeholder="Tìm kiếm sản phẩm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48"
                data-testid="input-search"
              />
            </div>
            
            <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-search">
              <Search className="w-5 h-5" />
            </Button>

            {isAuthenticated ? (
              <Link href="/orders">
                <Button variant="ghost" size="icon" data-testid="button-user">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
            ) : (
              <Button onClick={() => window.location.href = '/api/login'} variant="ghost" size="icon" data-testid="button-login">
                <User className="w-5 h-5" />
              </Button>
            )}

            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center p-0 text-xs"
                    data-testid="badge-cart-count"
                  >
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <div key={item.name}>
                      <Link 
                        href={item.href}
                        className="text-lg font-medium"
                        onClick={() => setIsMenuOpen(false)}
                        data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {item.name}
                      </Link>
                      {item.dropdown && (
                        <div className="ml-4 mt-2 space-y-2">
                          {item.dropdown.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.name}
                              href={dropdownItem.href}
                              className="block text-muted-foreground"
                              onClick={() => setIsMenuOpen(false)}
                              data-testid={`mobile-dropdown-${dropdownItem.name.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              {dropdownItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img 
                  src="/Logo_1759215530306.jpg" 
                  alt="Khang Long Việt - Dra Viet Co.,Ltd" 
                  className="h-20 w-auto"
                />
              </div>
              <p className="text-secondary-foreground/80 mb-2 font-semibold">
                CÔNG TY TNHH KHANG LONG VIỆT
              </p>
              <p className="text-secondary-foreground/80 mb-1 text-sm">
                Dra Viet Co.,Ltd
              </p>
              <p className="text-secondary-foreground/80 mb-4 leading-relaxed">
                Chuyên cung cấp yến sào cao cấp, nguyên chất 100% từ thiên nhiên. 
                Cam kết chất lượng và sức khỏe cho khách hàng.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-colors" data-testid="footer-facebook">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-colors" data-testid="footer-instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-colors" data-testid="footer-youtube">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h5 className="text-lg font-semibold mb-4">Sản Phẩm</h5>
              <ul className="space-y-2">
                <li><Link href="/products?category=raw_nest" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-raw-nest">Yến thô nguyên tổ</Link></li>
                <li><Link href="/products?category=refined_nest" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-refined-nest">Yến tinh chế</Link></li>
                <li><Link href="/products?category=pre_cooked" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-pre-cooked">Yến chưng sẵn</Link></li>
                <li><Link href="/products?category=gift_combo" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-gift-combo">Combo quà tặng</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="text-lg font-semibold mb-4">Hỗ Trợ</h5>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-about">Về chúng tôi</Link></li>
                <li><Link href="/blog" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-blog">Blog</Link></li>
                <li><Link href="/contact" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-contact">Liên hệ</Link></li>
                <li><a href="#" className="text-secondary-foreground/80 hover:text-primary transition-colors" data-testid="footer-faq">Câu hỏi thường gặp</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-lg font-semibold mb-4">Liên Hệ</h5>
              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 mr-3 text-primary mt-1 flex-shrink-0" />
                  <span className="text-secondary-foreground/80">192 Dương Quang Đông, phường Hòa Thuận, tỉnh Vĩnh Long</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-3 text-primary" />
                  <span className="text-secondary-foreground/80">+84 0975110919</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-3 text-primary" />
                  <span className="text-secondary-foreground/80">info@draviet.vn</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-3 text-primary" />
                  <span className="text-secondary-foreground/80">8:00 - 22:00 hàng ngày</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-secondary-foreground/60 text-sm">
                © 2024 Công ty TNHH Khang Long Việt. Tất cả quyền được bảo lưu.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-secondary-foreground/60 hover:text-primary text-sm transition-colors" data-testid="footer-terms">Điều khoản sử dụng</a>
                <a href="#" className="text-secondary-foreground/60 hover:text-primary text-sm transition-colors" data-testid="footer-privacy">Chính sách bảo mật</a>
                <a href="#" className="text-secondary-foreground/60 hover:text-primary text-sm transition-colors" data-testid="footer-sitemap">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        <Button size="icon" className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg" data-testid="button-whatsapp">
          <MessageCircle className="w-5 h-5" />
        </Button>
        <Button size="icon" className="bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg" data-testid="button-messenger">
          <MessageCircle className="w-5 h-5" />
        </Button>
        <Button 
          size="icon" 
          onClick={scrollToTop}
          className="bg-primary hover:bg-accent text-primary-foreground rounded-full shadow-lg"
          data-testid="button-scroll-top"
        >
          <ChevronUp className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
