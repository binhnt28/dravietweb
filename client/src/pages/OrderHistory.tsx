import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { 
  Package, 
  Calendar, 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react";
import { type Order, type OrderItem, type Product } from "@shared/schema";

export default function OrderHistory() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const { data: ordersData, isLoading } = useQuery({
    queryKey: ["/api/orders"],
  });

  const { data: orderDetail, isLoading: isLoadingDetail } = useQuery({
    queryKey: ["/api/orders", selectedOrder],
    enabled: !!selectedOrder,
  });

  const orders = ordersData?.orders || [];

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
          icon: AlertCircle 
        };
      default:
        return { 
          label: status, 
          color: 'bg-gray-100 text-gray-800',
          icon: Clock 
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

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-4">
          <Skeleton className="h-8 w-48" />
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" data-testid="order-history-page">
      <h1 className="text-3xl font-serif font-bold text-foreground mb-8">
        Lịch sử đơn hàng
      </h1>

      {orders.length === 0 ? (
        <Card className="text-center py-12" data-testid="no-orders">
          <CardContent>
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Chưa có đơn hàng nào</h2>
            <p className="text-muted-foreground mb-6">
              Bạn chưa có đơn hàng nào. Hãy khám phá các sản phẩm yến sào cao cấp của chúng tôi.
            </p>
            <Button data-testid="button-shop-now">
              Mua sắm ngay
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Orders List */}
          <div className="lg:col-span-2 space-y-4" data-testid="orders-list">
            {orders.map((order: Order) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;
              const isSelected = selectedOrder === order.id;

              return (
                <Card 
                  key={order.id} 
                  className={`cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => setSelectedOrder(order.id)}
                  data-testid={`order-${order.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Package className="w-5 h-5 text-muted-foreground" />
                          <span className="font-semibold" data-testid={`order-id-${order.id}`}>
                            #{order.id.slice(-8)}
                          </span>
                        </div>
                        <Badge className={statusInfo.color} data-testid={`order-status-${order.id}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                      </div>
                      <span className="font-semibold text-primary" data-testid={`order-total-${order.id}`}>
                        {parseFloat(order.totalAmount).toLocaleString()} VND
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span data-testid={`order-date-${order.id}`}>
                          {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span data-testid={`order-payment-${order.id}`}>
                          {getPaymentMethodLabel(order.paymentMethod)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground">Giao đến:</p>
                      <p className="font-medium" data-testid={`order-address-${order.id}`}>
                        {order.customerName} - {order.shippingAddress}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Order Detail */}
          <div className="lg:col-span-1">
            {selectedOrder ? (
              <Card className="sticky top-4" data-testid="order-detail">
                <CardHeader>
                  <CardTitle>Chi tiết đơn hàng</CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoadingDetail ? (
                    <div className="space-y-4">
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-20 w-full" />
                    </div>
                  ) : orderDetail ? (
                    <div className="space-y-4">
                      {/* Customer Info */}
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Thông tin khách hàng
                        </h4>
                        <div className="space-y-1 text-sm">
                          <p data-testid="detail-customer-name">{orderDetail.customerName}</p>
                          <p className="flex items-center gap-2">
                            <Phone className="w-3 h-3" />
                            <span data-testid="detail-customer-phone">{orderDetail.customerPhone}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            <span data-testid="detail-customer-email">{orderDetail.customerEmail}</span>
                          </p>
                        </div>
                      </div>

                      <Separator />

                      {/* Shipping Address */}
                      <div>
                        <h4 className="font-semibold mb-2">Địa chỉ giao hàng</h4>
                        <p className="text-sm" data-testid="detail-shipping-address">
                          {orderDetail.shippingAddress}
                        </p>
                      </div>

                      <Separator />

                      {/* Order Items */}
                      <div>
                        <h4 className="font-semibold mb-2">Sản phẩm đã đặt</h4>
                        <div className="space-y-3">
                          {orderDetail.items?.map((item: OrderItem & { product: Product }) => (
                            <div key={item.id} className="flex justify-between items-center text-sm" data-testid={`detail-item-${item.id}`}>
                              <div className="flex-1">
                                <p className="font-medium">{item.productName}</p>
                                <p className="text-muted-foreground">Số lượng: {item.quantity}</p>
                              </div>
                              <span className="font-medium">
                                {(parseFloat(item.price) * item.quantity).toLocaleString()} VND
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      {/* Order Summary */}
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Tạm tính:</span>
                          <span data-testid="detail-subtotal">
                            {(parseFloat(orderDetail.totalAmount) - parseFloat(orderDetail.shippingFee || '0') + parseFloat(orderDetail.discountAmount || '0')).toLocaleString()} VND
                          </span>
                        </div>
                        
                        <div className="flex justify-between">
                          <span>Phí vận chuyển:</span>
                          <span data-testid="detail-shipping-fee">
                            {parseFloat(orderDetail.shippingFee || '0') === 0 ? 'Miễn phí' : `${parseFloat(orderDetail.shippingFee || '0').toLocaleString()} VND`}
                          </span>
                        </div>
                        
                        {orderDetail.discountAmount && parseFloat(orderDetail.discountAmount) > 0 && (
                          <div className="flex justify-between text-green-600">
                            <span>Giảm giá:</span>
                            <span data-testid="detail-discount">
                              -{parseFloat(orderDetail.discountAmount).toLocaleString()} VND
                            </span>
                          </div>
                        )}
                        
                        <Separator />
                        
                        <div className="flex justify-between font-semibold">
                          <span>Tổng cộng:</span>
                          <span className="text-primary" data-testid="detail-total">
                            {parseFloat(orderDetail.totalAmount).toLocaleString()} VND
                          </span>
                        </div>
                      </div>

                      {/* Notes */}
                      {orderDetail.notes && (
                        <>
                          <Separator />
                          <div>
                            <h4 className="font-semibold mb-2">Ghi chú</h4>
                            <p className="text-sm text-muted-foreground" data-testid="detail-notes">
                              {orderDetail.notes}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            ) : (
              <Card className="sticky top-4" data-testid="no-order-selected">
                <CardContent className="p-8 text-center">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Chọn một đơn hàng để xem chi tiết
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
