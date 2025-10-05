import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "@/components/ProductCard";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { type Product } from "@shared/schema";

export default function Products() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: searchParams.get('search') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    inStock: searchParams.get('inStock') || '',
    page: parseInt(searchParams.get('page') || '1'),
    limit: parseInt(searchParams.get('limit') || '12'),
  });

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["/api/products", filters],
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  const updateFilters = (newFilters: Partial<typeof filters>) => {
    const updatedFilters = { ...filters, ...newFilters, page: 1 };
    setFilters(updatedFilters);
    
    const params = new URLSearchParams();
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (value && value !== '' && value !== 1) {
        params.set(key, value.toString());
      }
    });
    
    const newUrl = params.toString() ? `/products?${params.toString()}` : '/products';
    setLocation(newUrl);
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      search: '',
      minPrice: '',
      maxPrice: '',
      inStock: '',
      page: 1,
      limit: 12,
    });
    setLocation('/products');
  };

  const categoryNames = {
    raw_nest: 'Yến thô nguyên tổ',
    refined_nest: 'Yến tinh chế',
    pre_cooked: 'Yến chưng sẵn',
    gift_combo: 'Combo quà tặng'
  };

  const products = productsData?.products || [];
  const totalProducts = productsData?.total || 0;
  const totalPages = Math.ceil(totalProducts / filters.limit);

  return (
    <div className="container mx-auto px-4 py-8" data-testid="products-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
          Sản Phẩm Yến Sào
        </h1>
        <p className="text-xl text-muted-foreground">
          Khám phá bộ sưu tập yến sào cao cấp, nguyên chất 100% từ thiên nhiên
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm sản phẩm..."
                value={filters.search}
                onChange={(e) => updateFilters({ search: e.target.value })}
                className="pl-10"
                data-testid="input-search"
              />
            </div>

            <Select value={filters.category || "all"} onValueChange={(value) => updateFilters({ category: value === "all" ? '' : value })}>
              <SelectTrigger data-testid="select-category">
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả danh mục</SelectItem>
                {Object.entries(categoryNames).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Giá từ"
                value={filters.minPrice}
                onChange={(e) => updateFilters({ minPrice: e.target.value })}
                data-testid="input-min-price"
              />
              <Input
                type="number"
                placeholder="Giá đến"
                value={filters.maxPrice}
                onChange={(e) => updateFilters({ maxPrice: e.target.value })}
                data-testid="input-max-price"
              />
            </div>

            <div className="flex gap-2">
              <Select value={filters.inStock || "all"} onValueChange={(value) => updateFilters({ inStock: value === "all" ? '' : value })}>
                <SelectTrigger data-testid="select-stock">
                  <SelectValue placeholder="Tình trạng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="true">Còn hàng</SelectItem>
                  <SelectItem value="false">Hết hàng</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" onClick={clearFilters} data-testid="button-clear-filters">
                <Filter className="w-4 h-4 mr-2" />
                Xóa bộ lọc
              </Button>
            </div>
          </div>

          {/* Active Filters */}
          {(filters.category || filters.search || filters.minPrice || filters.maxPrice || filters.inStock) && (
            <div className="flex flex-wrap gap-2 mt-4">
              {filters.category && (
                <Badge variant="secondary" data-testid={`filter-badge-category`}>
                  {categoryNames[filters.category as keyof typeof categoryNames]}
                  <button 
                    onClick={() => updateFilters({ category: '' })}
                    className="ml-2 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {filters.search && (
                <Badge variant="secondary" data-testid="filter-badge-search">
                  Tìm kiếm: "{filters.search}"
                  <button 
                    onClick={() => updateFilters({ search: '' })}
                    className="ml-2 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {(filters.minPrice || filters.maxPrice) && (
                <Badge variant="secondary" data-testid="filter-badge-price">
                  Giá: {filters.minPrice || '0'} - {filters.maxPrice || '∞'}
                  <button 
                    onClick={() => updateFilters({ minPrice: '', maxPrice: '' })}
                    className="ml-2 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {filters.inStock && (
                <Badge variant="secondary" data-testid="filter-badge-stock">
                  {filters.inStock === 'true' ? 'Còn hàng' : 'Hết hàng'}
                  <button 
                    onClick={() => updateFilters({ inStock: '' })}
                    className="ml-2 hover:text-destructive"
                  >
                    ×
                  </button>
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-muted-foreground" data-testid="results-summary">
          Hiển thị {products.length} trong tổng số {totalProducts} sản phẩm
        </p>
        <Select 
          value={filters.limit.toString()} 
          onValueChange={(value) => updateFilters({ limit: parseInt(value) })}
        >
          <SelectTrigger className="w-48" data-testid="select-limit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="12">12 sản phẩm</SelectItem>
            <SelectItem value="24">24 sản phẩm</SelectItem>
            <SelectItem value="48">48 sản phẩm</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="products-loading">
          {[...Array(12)].map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="w-full h-48" />
              <CardContent className="p-4">
                <Skeleton className="h-6 mb-2" />
                <Skeleton className="h-4 mb-4" />
                <Skeleton className="h-6 w-24 mb-4" />
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : products.length === 0 ? (
        <Card className="text-center py-12" data-testid="no-products">
          <CardContent>
            <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Không tìm thấy sản phẩm</h3>
            <p className="text-muted-foreground mb-4">
              Thử điều chỉnh bộ lọc hoặc tìm kiếm khác
            </p>
            <Button onClick={clearFilters} data-testid="button-clear-all-filters">
              Xóa tất cả bộ lọc
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="products-grid">
          {products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12" data-testid="pagination">
          <Button
            variant="outline"
            disabled={filters.page <= 1}
            onClick={() => updateFilters({ page: filters.page - 1 })}
            data-testid="button-prev-page"
          >
            Trước
          </Button>
          
          {[...Array(Math.min(5, totalPages))].map((_, i) => {
            const pageNum = Math.max(1, Math.min(totalPages - 4, filters.page - 2)) + i;
            if (pageNum > totalPages) return null;
            
            return (
              <Button
                key={pageNum}
                variant={filters.page === pageNum ? "default" : "outline"}
                onClick={() => updateFilters({ page: pageNum })}
                data-testid={`button-page-${pageNum}`}
              >
                {pageNum}
              </Button>
            );
          })}
          
          <Button
            variant="outline"
            disabled={filters.page >= totalPages}
            onClick={() => updateFilters({ page: filters.page + 1 })}
            data-testid="button-next-page"
          >
            Sau
          </Button>
        </div>
      )}
    </div>
  );
}
