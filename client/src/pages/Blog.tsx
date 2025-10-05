import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Calendar, User, Tag, BookOpen, Clock } from "lucide-react";
import { type BlogPost } from "@shared/schema";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const limit = 9;

  const { data: blogData, isLoading } = useQuery({
    queryKey: ["/api/blog/posts", { published: true, page, limit }],
  });

  const posts = blogData?.posts || [];
  const totalPosts = blogData?.total || 0;
  const totalPages = Math.ceil(totalPosts / limit);

  const filteredPosts = posts.filter((post: BlogPost) =>
    searchQuery === "" || 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const featuredCategories = [
    { name: "Công dụng yến sào", slug: "cong-dung-yen-sao", count: 12 },
    { name: "Cách sử dụng", slug: "cach-su-dung", count: 8 },
    { name: "Kiến thức dinh dưỡng", slug: "kien-thuc-dinh-duong", count: 15 },
    { name: "Bí quyết làm đẹp", slug: "bi-quyet-lam-dep", count: 6 },
    { name: "Sức khỏe gia đình", slug: "suc-khoe-gia-dinh", count: 10 }
  ];

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <Card key={i}>
                <Skeleton className="w-full h-48" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 mb-2" />
                  <Skeleton className="h-4 mb-4" />
                  <Skeleton className="h-4 w-24" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" data-testid="blog-page">
      {/* Hero Section */}
      <div className="text-center mb-12" data-testid="blog-hero">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
          Blog Yến Sào
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Khám phá những kiến thức bổ ích về yến sào, cách sử dụng và những bí quyết chăm sóc sức khỏe
        </p>
        
        {/* Search */}
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm bài viết..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-blog"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6" data-testid="blog-sidebar">
          {/* Categories */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5" />
                Chủ đề nổi bật
              </h3>
              <div className="space-y-3">
                {featuredCategories.map((category) => (
                  <Link key={category.slug} href={`/blog?category=${category.slug}`}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer" data-testid={`category-${category.slug}`}>
                      <span className="font-medium">{category.name}</span>
                      <Badge variant="secondary">{category.count}</Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Popular Tags */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Tags phổ biến</h3>
              <div className="flex flex-wrap gap-2">
                {['yến sào', 'sức khỏe', 'làm đẹp', 'dinh dưỡng', 'công dụng', 'cách dùng', 'bà bầu', 'trẻ em'].map((tag) => (
                  <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors" data-testid={`tag-${tag}`}>
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Newsletter */}
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">Đăng ký nhận tin</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Nhận những bài viết mới nhất về yến sào và sức khỏe
              </p>
              <div className="space-y-3">
                <Input placeholder="Email của bạn" data-testid="input-newsletter" />
                <Button className="w-full" data-testid="button-subscribe">
                  Đăng ký
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Blog Posts */}
        <div className="lg:col-span-3">
          {filteredPosts.length === 0 ? (
            <Card className="text-center py-12" data-testid="no-posts">
              <CardContent>
                <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
                <h3 className="text-xl font-semibold mb-2">Không tìm thấy bài viết</h3>
                <p className="text-muted-foreground">
                  {searchQuery ? `Không có bài viết nào khớp với "${searchQuery}"` : 'Chưa có bài viết nào được đăng'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" data-testid="blog-posts-grid">
                {filteredPosts.map((post: BlogPost) => (
                  <Card key={post.id} className="group hover:shadow-lg transition-all duration-300" data-testid={`blog-post-${post.id}`}>
                    <div className="relative overflow-hidden">
                      <img
                        src={post.imageUrl || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"}
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        data-testid={`blog-post-image-${post.id}`}
                      />
                      <div className="absolute top-4 left-4">
                        {post.tags && post.tags.length > 0 && (
                          <Badge className="bg-primary/90 text-primary-foreground">
                            {post.tags[0]}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span data-testid={`blog-post-date-${post.id}`}>
                            {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{getReadingTime(post.content)} phút đọc</span>
                        </div>
                      </div>
                      
                      <Link href={`/blog/${post.slug}`}>
                        <h3 className="text-xl font-semibold text-foreground mb-3 hover:text-primary transition-colors line-clamp-2" data-testid={`blog-post-title-${post.id}`}>
                          {post.title}
                        </h3>
                      </Link>
                      
                      <p className="text-muted-foreground line-clamp-3 mb-4" data-testid={`blog-post-excerpt-${post.id}`}>
                        {post.excerpt || post.content.substring(0, 150) + '...'}
                      </p>
                      
                      <Link href={`/blog/${post.slug}`}>
                        <Button variant="ghost" className="p-0 h-auto font-semibold text-primary hover:text-primary/80" data-testid={`blog-post-read-more-${post.id}`}>
                          Đọc thêm →
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2" data-testid="blog-pagination">
                  <Button
                    variant="outline"
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                    data-testid="button-prev-page"
                  >
                    Trước
                  </Button>
                  
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
                    if (pageNum > totalPages) return null;
                    
                    return (
                      <Button
                        key={pageNum}
                        variant={page === pageNum ? "default" : "outline"}
                        onClick={() => setPage(pageNum)}
                        data-testid={`button-page-${pageNum}`}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                  
                  <Button
                    variant="outline"
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                    data-testid="button-next-page"
                  >
                    Sau
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
