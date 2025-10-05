import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  Facebook, 
  Twitter, 
  Link as LinkIcon,
  BookOpen,
  Tag
} from "lucide-react";
import { type BlogPost } from "@shared/schema";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading } = useQuery({
    queryKey: ["/api/blog/posts", slug],
    enabled: !!slug,
  });

  const { data: relatedPosts } = useQuery({
    queryKey: ["/api/blog/posts", { published: true, limit: 3 }],
    enabled: !!post,
  });

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  const sharePost = (platform: string) => {
    const url = window.location.href;
    const title = post?.title || '';
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        break;
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-6 w-64" />
          <Skeleton className="h-64 w-full rounded-lg" />
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-4">Không tìm thấy bài viết</h2>
            <p className="text-muted-foreground mb-6">
              Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
            </p>
            <Link href="/blog">
              <Button>Quay lại Blog</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" data-testid="blog-post-page">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Trang chủ</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-foreground">Blog</Link>
        <span>/</span>
        <span className="text-foreground">{post.title}</span>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <article data-testid="blog-post-content">
            {/* Back Button */}
            <Link href="/blog">
              <Button variant="ghost" className="mb-6" data-testid="button-back-to-blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Quay lại Blog
              </Button>
            </Link>

            {/* Header */}
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                {post.tags && post.tags.length > 0 && (
                  <div className="flex gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" data-testid={`tag-${tag}`}>
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground leading-tight mb-6" data-testid="post-title">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span data-testid="post-date">
                    {new Date(post.createdAt).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span data-testid="reading-time">{getReadingTime(post.content)} phút đọc</span>
                </div>
                {post.authorId && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>Tác giả</span>
                  </div>
                )}
              </div>

              {/* Featured Image */}
              {post.imageUrl && (
                <div className="mb-8">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
                    data-testid="post-featured-image"
                  />
                </div>
              )}

              {/* Excerpt */}
              {post.excerpt && (
                <div className="bg-muted p-6 rounded-lg mb-8 border-l-4 border-primary">
                  <p className="text-lg text-muted-foreground italic" data-testid="post-excerpt">
                    {post.excerpt}
                  </p>
                </div>
              )}
            </header>

            {/* Content */}
            <div className="prose prose-lg max-w-none mb-12" data-testid="post-content">
              <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br>') }} />
            </div>

            {/* Share */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Chia sẻ bài viết
                </h3>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => sharePost('facebook')}
                    data-testid="button-share-facebook"
                  >
                    <Facebook className="w-4 h-4 mr-2" />
                    Facebook
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => sharePost('twitter')}
                    data-testid="button-share-twitter"
                  >
                    <Twitter className="w-4 h-4 mr-2" />
                    Twitter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => sharePost('copy')}
                    data-testid="button-copy-link"
                  >
                    <LinkIcon className="w-4 h-4 mr-2" />
                    Sao chép link
                  </Button>
                </div>
              </CardContent>
            </Card>
          </article>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-4 space-y-6">
            {/* Table of Contents (if content has headings) */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Mục lục</h3>
                <nav className="space-y-2">
                  <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                    Giới thiệu về yến sào
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                    Công dụng của yến sào
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                    Cách sử dụng hiệu quả
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                    Lưu ý khi sử dụng
                  </a>
                </nav>
              </CardContent>
            </Card>

            {/* Related Posts */}
            {relatedPosts?.posts && relatedPosts.posts.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Bài viết liên quan</h3>
                  <div className="space-y-4">
                    {relatedPosts.posts.slice(0, 3).map((relatedPost: BlogPost) => (
                      <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                        <div className="group cursor-pointer" data-testid={`related-post-${relatedPost.id}`}>
                          <div className="flex gap-3">
                            <img
                              src={relatedPost.imageUrl || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=60"}
                              alt={relatedPost.title}
                              className="w-16 h-12 object-cover rounded"
                            />
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                                {relatedPost.title}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(relatedPost.createdAt).toLocaleDateString('vi-VN')}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Categories */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Chủ đề</h3>
                <div className="flex flex-wrap gap-2">
                  {['Công dụng yến sào', 'Cách sử dụng', 'Kiến thức dinh dưỡng', 'Làm đẹp'].map((category) => (
                    <Badge key={category} variant="outline" className="text-xs">
                      {category}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
