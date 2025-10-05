import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  ShoppingCart, 
  Search, 
  Eye, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin,
  Package,
  CreditCard,
  Clock,
  CheckCircle,
  Truck,
  AlertCircle,
  X
} from "lucide-react";
import { type Order, type OrderItem, type Product } from "@shared/schema";

export default function AdminOrders() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  // Fetch orders
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ["/api/orders"],
  });

  // Fetch order detail
  const { data: orderDetail, isLoading: isLoadingDetail } = useQuery({
    queryKey: ["/api/orders", selectedOrder],
    enabled: !!selectedOrder,
  });

  // Update order status mutation
  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await apiRequest("PUT", `/api/orders/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Thành công",
        description: "Trạng thái đơn hàng đã được cập nhật",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể cập nhật trạng thái",
        variant: "destructive",
      });
    },
  });

  const orders = ordersData?.orders || [];

  // Filter orders
  const filteredOrders = orders.filter((order: Order) => {
    const matchesSearch = searchQuery === "" || 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { 
          label: 'Chờ xác nhận', 
          color: 'bg-yellow-100 text-yellow-800',
          icon: Clock 
        };
      case 'processing':
        return { 
          label: 'Đang xử lý', 
          color: 'bg-blue-100 text-blue-800',
          icon: Package 
        };
      case 'shipped':
        return { 
          label: 'Đang giao', 
          color: 'bg-purple-100 text-purple-800',
          icon: Truck 
        };
      case 'completed':
        return { 
          label: 'Hoàn thành', 
          color: 'bg-green-100 text-green-800',
          icon: CheckCircle 
        };
      case 'cancelled':
        return { 
          label: 'Đã hủy', 
          color: 'bg-red-100 text-red-800',
          icon: X 
        };
      default:
        return { 
          label: status, 
          color: 'bg-gray-100 text-gray-800',
          icon: AlertCircle 
        };
    }
  };

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'cod':
        return 'Thanh toán khi nhận hàng';
      case 'bank_transfer':
        return 'Chuyển khoản ngân hàng';
      case 'momo':
        return 'Ví MoMo';
      case 'zalopay':
        return 'ZaloPay';
      case 'vnpay':
        return 'VNPay';
      default:
        return method;
    }
  };

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    updateStatusMutation.mutate({ id: orderId, status: newStatus });
  };

  const statusOptions = [
    { value: 'pending', label: 'Chờ xác nhận' },
    { value: 'processing', label: 'Đang xử lý' },
    { value: 'shipped', label: 'Đang giao' },
    { value: 'completed', label: 'Hoàn thành' },
    { value: 'cancelled', label: 'Đã hủy' },
  ];

  return (
    <div className="container mx-auto px-4 py-8" data-testid="admin-orders">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
          Quản Lý Đơn Hàng
        </h1>
        <p className="text-muted-foreground">
          Xem và quản lý tất cả đơn hàng từ khách hàng
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm đơn hàng, khách hàng..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-orders"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger data-testid="select-status-filter">
                <SelectValue placeholder="Tất cả trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Tất cả trạng thái</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="text-sm text-muted-foreground flex items-center">
              Tổng: {filteredOrders.length} đơn hàng
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card data-testid="orders-table">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Danh sách đơn hàng
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded">
                  <div>
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-8 w-24" />
                </div>
              ))}
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Không có đơn hàng</h3>
              <p className="text-muted-foreground">
                {searchQuery || statusFilter ? "Không tìm thấy đơn hàng phù hợp" : "Chưa có đơn hàng nào"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order: Order) => {
                const statusInfo = getStatusInfo(order.status);
                const StatusIcon = statusInfo.icon;

                return (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded hover:bg-muted/50 transition-colors" data-testid={`order-row-${order.id}`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground" data-testid={`order-id-${order.id}`}>
                          #{order.id.slice(-8)}
                        </h4>
                        <Badge className={statusInfo.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div>
                          <p className="font-medium text-foreground" data-testid={`order-customer-${order.id}`}>
                            {order.customerName}
                          </p>
                          <p>{order.customerEmail}</p>
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span data-testid={`order-date-${order.id}`}>
                              {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <CreditCard className="w-3 h-3" />
                            <span>{getPaymentMethodLabel(order.paymentMethod)}</span>
                          </div>
                        </div>
                        <div>
                          <p className="font-semibold text-primary text-lg" data-testid={`order-amount-${order.id}`}>
                            {parseFloat(order.totalAmount).toLocaleString()} VND
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Status Update */}
                      <Select 
                        value={order.status} 
                        onValueChange={(value) => handleStatusUpdate(order.id, value)}
                      >
                        <SelectTrigger className="w-40" data-testid={`select-status-${order.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((status) => (
                            <SelectItem key={status.value} value={status.value}>
                              {status.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {/* View Detail */}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedOrder(order.id)}
                            data-testid={`button-view-${order.id}`}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Chi tiết đơn hàng #{order.id.slice(-8)}</DialogTitle>
                          </DialogHeader>
                          
                          {isLoadingDetail ? (
                            <div className="space-y-4">
                              <Skeleton className="h-6 w-full" />
                              <Skeleton className="h-4 w-3/4" />
                              <Skeleton className="h-20 w-full" />
                            </div>
                          ) : orderDetail ? (
                            <div className="space-y-6" data-testid={`order-detail-${order.id}`}>
                              {/* Customer Info */}
                              <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    Thông tin khách hàng
                                  </h4>
                                  <div className="space-y-2 text-sm">
                                    <p><strong>Tên:</strong> {orderDetail.customerName}</p>
                                    <p className="flex items-center gap-2">
                                      <Phone className="w-3 h-3" />
                                      {orderDetail.customerPhone}
                                    </p>
                                    <p className="flex items-center gap-2">
                                      <Mail className="w-3 h-3" />
                                      {orderDetail.customerEmail}
                                    </p>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    Địa chỉ giao hàng
                                  </h4>
                                  <p className="text-sm">{orderDetail.shippingAddress}</p>
                                </div>
                              </div>

                              {/* Order Items */}
                              <div>
                                <h4 className="font-semibold mb-3">Sản phẩm đã đặt</h4>
                                <div className="space-y-3">
                                  {orderDetail.items?.map((item: OrderItem & { product: Product }) => (
                                    <div key={item.id} className="flex items-center justify-between p-3 border rounded">
                                      <div className="flex items-center gap-3">
                                        <img
                                          src={item.product?.images?.[0] || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"}
                                          alt={item.productName}
                                          className="w-12 h-12 object-cover rounded"
                                        />
                                        <div>
                                          <p className="font-medium">{item.productName}</p>
                                          <p className="text-sm text-muted-foreground">
                                            Số lượng: {item.quantity}
                                          </p>
                                        </div>
                                      </div>
                                      <p className="font-medium">
                                        {(parseFloat(item.price) * item.quantity).toLocaleString()} VND
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Order Summary */}
                              <div className="border-t pt-4">
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span>Tạm tính:</span>
                                    <span>
                                      {(parseFloat(orderDetail.totalAmount) - parseFloat(orderDetail.shippingFee || '0') + parseFloat(orderDetail.discountAmount || '0')).toLocaleString()} VND
                                    </span>
                                  </div>
                                  
                                  <div className="flex justify-between">
                                    <span>Phí vận chuyển:</span>
                                    <span>
                                      {parseFloat(orderDetail.shippingFee || '0') === 0 ? 'Miễn phí' : `${parseFloat(orderDetail.shippingFee || '0').toLocaleString()} VND`}
                                    </span>
                                  </div>
                                  
                                  {orderDetail.discountAmount && parseFloat(orderDetail.discountAmount) > 0 && (
                                    <div className="flex justify-between text-green-600">
                                      <span>Giảm giá:</span>
                                      <span>-{parseFloat(orderDetail.discountAmount).toLocaleString()} VND</span>
                                    </div>
                                  )}
                                  
                                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                                    <span>Tổng cộng:</span>
                                    <span className="text-primary">
                                      {parseFloat(orderDetail.totalAmount).toLocaleString()} VND
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Notes */}
                              {orderDetail.notes && (
                                <div>
                                  <h4 className="font-semibold mb-2">Ghi chú</h4>
                                  <p className="text-sm bg-muted p-3 rounded">{orderDetail.notes}</p>
                                </div>
                              )}
                            </div>
                          ) : null}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
