import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  Package, 
  ShoppingCart, 
  Users, 
  TrendingUp,
  DollarSign,
  Calendar,
  Eye,
  AlertCircle
} from "lucide-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { user, isLoading: isAuthLoading } = useAuth();
  const { toast } = useToast();

  // Redirect if not admin
  useEffect(() => {
    if (!isAuthLoading && (!user || !user.isAdmin)) {
      toast({
        title: "Truy cập bị từ chối",
        description: "Bạn không có quyền truy cập trang quản trị",
        variant: "destructive",
      });
      setTimeout(() => {
        setLocation("/");
      }, 500);
      return;
    }
  }, [user, isAuthLoading, toast, setLocation]);

  // Fetch dashboard data
  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders"],
    enabled: user?.isAdmin,
    retry: false,
  });

  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ["/api/products"],
    enabled: user?.isAdmin,
    retry: false,
  });

  if (isAuthLoading || (!user?.isAdmin)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const orders = ordersData?.orders || [];
  const products = productsData?.products || [];

  // Calculate stats
  const totalRevenue = orders.reduce((sum: number, order: any) => 
    sum + parseFloat(order.totalAmount), 0
  );
  
  const recentOrders = orders.slice(0, 5);
  const pendingOrders = orders.filter((order: any) => order.status === 'pending').length;
  const totalProducts = products.length;
  const outOfStockProducts = products.filter((product: any) => !product.inStock).length;

  const stats = [
    {
      title: "Tổng doanh thu",
      value: `${totalRevenue.toLocaleString()} VND`,
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Đơn hàng chờ xử lý",
      value: pendingOrders.toString(),
      icon: ShoppingCart,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    },
    {
      title: "Tổng sản phẩm",
      value: totalProducts.toString(),
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Sản phẩm hết hàng",
      value: outOfStockProducts.toString(),
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100"
    }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-800' };
      case 'processing':
        return { label: 'Đang xử lý', color: 'bg-blue-100 text-blue-800' };
      case 'shipped':
        return { label: 'Đang giao', color: 'bg-purple-100 text-purple-800' };
      case 'completed':
        return { label: 'Hoàn thành', color: 'bg-green-100 text-green-800' };
      case 'cancelled':
        return { label: 'Đã hủy', color: 'bg-red-100 text-red-800' };
      default:
        return { label: status, color: 'bg-gray-100 text-gray-800' };
    }
  };

  return (
    <div className="container mx-auto px-4 py-8" data-testid="admin-dashboard">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
          Bảng Điều Khiển Quản Trị
        </h1>
        <p className="text-muted-foreground">
          Tổng quan về hoạt động kinh doanh và quản lý hệ thống
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} data-testid={`stat-card-${index}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground" data-testid={`stat-value-${index}`}>
                      {stat.value}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <Card data-testid="recent-orders">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              Đơn hàng gần đây
            </CardTitle>
          </CardHeader>
          <CardContent>
            {ordersLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))}
              </div>
            ) : recentOrders.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">Chưa có đơn hàng nào</p>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order: any) => {
                  const statusInfo = getStatusInfo(order.status);
                  return (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded hover:bg-muted/50 transition-colors" data-testid={`recent-order-${order.id}`}>
                      <div>
                        <p className="font-medium" data-testid={`order-id-${order.id}`}>
                          #{order.id.slice(-8)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.customerName}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusInfo.color}`}>
                          {statusInfo.label}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-primary" data-testid={`order-amount-${order.id}`}>
                          {parseFloat(order.totalAmount).toLocaleString()} VND
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card data-testid="quick-actions">
          <CardHeader>
            <CardTitle>Thao tác nhanh</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setLocation("/admin/products")}
                className="p-4 border rounded-lg hover:bg-muted transition-colors text-left"
                data-testid="quick-action-products"
              >
                <Package className="w-8 h-8 text-primary mb-2" />
                <p className="font-medium">Quản lý sản phẩm</p>
                <p className="text-sm text-muted-foreground">Thêm, sửa, xóa sản phẩm</p>
              </button>

              <button
                onClick={() => setLocation("/admin/orders")}
                className="p-4 border rounded-lg hover:bg-muted transition-colors text-left"
                data-testid="quick-action-orders"
              >
                <ShoppingCart className="w-8 h-8 text-primary mb-2" />
                <p className="font-medium">Quản lý đơn hàng</p>
                <p className="text-sm text-muted-foreground">Xem và xử lý đơn hàng</p>
              </button>

              <button
                onClick={() => setLocation("/admin/customers")}
                className="p-4 border rounded-lg hover:bg-muted transition-colors text-left"
                data-testid="quick-action-customers"
              >
                <Users className="w-8 h-8 text-primary mb-2" />
                <p className="font-medium">Quản lý khách hàng</p>
                <p className="text-sm text-muted-foreground">Xem thông tin khách hàng</p>
              </button>

              <button
                onClick={() => setLocation("/admin/blog")}
                className="p-4 border rounded-lg hover:bg-muted transition-colors text-left"
                data-testid="quick-action-blog"
              >
                <Eye className="w-8 h-8 text-primary mb-2" />
                <p className="font-medium">Quản lý blog</p>
                <p className="text-sm text-muted-foreground">Viết và quản lý bài viết</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card className="mt-8" data-testid="system-status">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Tình trạng hệ thống
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-6 h-6 bg-green-500 rounded-full"></div>
              </div>
              <p className="font-medium">Hệ thống hoạt động bình thường</p>
              <p className="text-sm text-muted-foreground">Uptime: 99.9%</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <p className="font-medium">Cập nhật gần nhất</p>
              <p className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString('vi-VN')}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
              <p className="font-medium">Phiên bản hiện tại</p>
              <p className="text-sm text-muted-foreground">v1.0.0</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
