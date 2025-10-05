import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  Search, 
  Eye, 
  Calendar, 
  Mail, 
  Phone,
  ShoppingCart,
  DollarSign,
  MapPin,
  User
} from "lucide-react";
import { type User as UserType, type Order } from "@shared/schema";

export default function AdminCustomers() {
  const [, setLocation] = useLocation();
  const { user, isLoading: isAuthLoading } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);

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

  // Fetch all orders to get customer data
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ["/api/orders"],
    enabled: user?.isAdmin,
    retry: false,
  });

  // Fetch customer orders
  const { data: customerOrders, isLoading: isLoadingCustomerOrders } = useQuery({
    queryKey: ["/api/orders", { customer: selectedCustomer }],
    enabled: !!selectedCustomer,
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

  // Extract unique customers from orders
  const customers = orders.reduce((acc: any[], order: Order) => {
    const existingCustomer = acc.find(c => c.email === order.customerEmail);
    if (existingCustomer) {
      existingCustomer.totalOrders += 1;
      existingCustomer.totalSpent += parseFloat(order.totalAmount);
      existingCustomer.lastOrderDate = new Date(order.createdAt) > new Date(existingCustomer.lastOrderDate) 
        ? order.createdAt 
        : existingCustomer.lastOrderDate;
    } else {
      acc.push({
        id: `customer-${order.customerEmail}`,
        name: order.customerName,
        email: order.customerEmail,
        phone: order.customerPhone,
        address: order.shippingAddress,
        totalOrders: 1,
        totalSpent: parseFloat(order.totalAmount),
        firstOrderDate: order.createdAt,
        lastOrderDate: order.createdAt,
        status: 'active'
      });
    }
    return acc;
  }, []);

  // Filter customers
  const filteredCustomers = customers.filter((customer: any) => {
    return searchQuery === "" || 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getCustomerType = (totalSpent: number) => {
    if (totalSpent >= 10000000) return { label: 'VIP', color: 'bg-purple-100 text-purple-800' };
    if (totalSpent >= 5000000) return { label: 'Thân thiết', color: 'bg-gold-100 text-gold-800' };
    if (totalSpent >= 1000000) return { label: 'Bạc', color: 'bg-gray-100 text-gray-800' };
    return { label: 'Mới', color: 'bg-blue-100 text-blue-800' };
  };

  const selectedCustomerData = selectedCustomer ? 
    customers.find((c: any) => c.id === selectedCustomer) : null;

  const customerOrdersData = selectedCustomer ? 
    orders.filter((order: Order) => 
      selectedCustomerData && order.customerEmail === selectedCustomerData.email
    ) : [];

  return (
    <div className="container mx-auto px-4 py-8" data-testid="admin-customers">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
          Quản Lý Khách Hàng
        </h1>
        <p className="text-muted-foreground">
          Xem và quản lý thông tin khách hàng và lịch sử mua hàng
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card data-testid="stat-total-customers">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Tổng khách hàng</p>
                <p className="text-2xl font-bold text-foreground">{customers.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-vip-customers">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Khách hàng VIP</p>
                <p className="text-2xl font-bold text-foreground">
                  {customers.filter((c: any) => c.totalSpent >= 10000000).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-total-revenue">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Tổng doanh thu</p>
                <p className="text-2xl font-bold text-foreground">
                  {customers.reduce((sum: number, c: any) => sum + c.totalSpent, 0).toLocaleString()} VND
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-avg-order-value">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Giá trị đơn TB</p>
                <p className="text-2xl font-bold text-foreground">
                  {customers.length > 0 ? 
                    Math.round(customers.reduce((sum: number, c: any) => sum + c.totalSpent, 0) / 
                    customers.reduce((sum: number, c: any) => sum + c.totalOrders, 0)).toLocaleString() : 0} VND
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Filter */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm khách hàng..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-customers"
              />
            </div>
            <div></div>
            <div className="text-sm text-muted-foreground flex items-center">
              Tổng: {filteredCustomers.length} khách hàng
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card data-testid="customers-table">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Danh sách khách hàng
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded">
                  <div>
                    <Skeleton className="h-4 w-48 mb-2" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-8 w-24" />
                </div>
              ))}
            </div>
          ) : filteredCustomers.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Không có khách hàng</h3>
              <p className="text-muted-foreground">
                {searchQuery ? "Không tìm thấy khách hàng phù hợp" : "Chưa có khách hàng nào"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCustomers.map((customer: any) => {
                const customerType = getCustomerType(customer.totalSpent);

                return (
                  <div key={customer.id} className="flex items-center justify-between p-4 border rounded hover:bg-muted/50 transition-colors" data-testid={`customer-row-${customer.id}`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground" data-testid={`customer-name-${customer.id}`}>
                          {customer.name}
                        </h4>
                        <Badge className={customerType.color}>
                          {customerType.label}
                        </Badge>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div>
                          <div className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            <span data-testid={`customer-email-${customer.id}`}>{customer.email}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <Phone className="w-3 h-3" />
                            <span>{customer.phone}</span>
                          </div>
                        </div>
                        <div>
                          <p><strong>Tổng đơn:</strong> {customer.totalOrders}</p>
                          <p><strong>Tổng chi:</strong> {customer.totalSpent.toLocaleString()} VND</p>
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>Đơn cuối: {new Date(customer.lastOrderDate).toLocaleDateString('vi-VN')}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedCustomer(customer.id)}
                            data-testid={`button-view-customer-${customer.id}`}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Chi tiết khách hàng: {customer.name}</DialogTitle>
                          </DialogHeader>
                          
                          {selectedCustomerData && (
                            <div className="space-y-6" data-testid={`customer-detail-${customer.id}`}>
                              {/* Customer Info */}
                              <div className="grid md:grid-cols-2 gap-6">
                                <Card>
                                  <CardHeader>
                                    <CardTitle className="text-lg">Thông tin cá nhân</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div className="flex items-center gap-2">
                                      <User className="w-4 h-4 text-muted-foreground" />
                                      <span className="font-medium">{selectedCustomerData.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Mail className="w-4 h-4 text-muted-foreground" />
                                      <span>{selectedCustomerData.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Phone className="w-4 h-4 text-muted-foreground" />
                                      <span>{selectedCustomerData.phone}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                      <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                                      <span className="text-sm">{selectedCustomerData.address}</span>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card>
                                  <CardHeader>
                                    <CardTitle className="text-lg">Thống kê mua hàng</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div className="flex justify-between">
                                      <span>Tổng đơn hàng:</span>
                                      <span className="font-medium">{selectedCustomerData.totalOrders}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Tổng chi tiêu:</span>
                                      <span className="font-medium text-primary">
                                        {selectedCustomerData.totalSpent.toLocaleString()} VND
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Đơn trung bình:</span>
                                      <span className="font-medium">
                                        {Math.round(selectedCustomerData.totalSpent / selectedCustomerData.totalOrders).toLocaleString()} VND
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Đơn đầu tiên:</span>
                                      <span>{new Date(selectedCustomerData.firstOrderDate).toLocaleDateString('vi-VN')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Đơn gần nhất:</span>
                                      <span>{new Date(selectedCustomerData.lastOrderDate).toLocaleDateString('vi-VN')}</span>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Order History */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-lg">Lịch sử đơn hàng</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <div className="space-y-3">
                                    {customerOrdersData.map((order: Order) => (
                                      <div key={order.id} className="flex items-center justify-between p-3 border rounded">
                                        <div>
                                          <p className="font-medium">#{order.id.slice(-8)}</p>
                                          <p className="text-sm text-muted-foreground">
                                            {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                                          </p>
                                        </div>
                                        <div className="text-center">
                                          <Badge variant={order.status === 'completed' ? 'default' : 'secondary'}>
                                            {order.status === 'completed' ? 'Hoàn thành' : 
                                             order.status === 'pending' ? 'Chờ xử lý' :
                                             order.status === 'processing' ? 'Đang xử lý' :
                                             order.status === 'shipped' ? 'Đang giao' : 'Đã hủy'}
                                          </Badge>
                                        </div>
                                        <div className="text-right">
                                          <p className="font-medium text-primary">
                                            {parseFloat(order.totalAmount).toLocaleString()} VND
                                          </p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          )}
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
