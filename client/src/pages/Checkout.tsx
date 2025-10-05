import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useCart } from "@/components/CartProvider";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { checkoutSchema, type CheckoutForm } from "@shared/schema";
import { ArrowLeft, CreditCard, Truck, MapPin, Phone, User, Mail } from "lucide-react";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { cartItems, totalAmount, clearCart } = useCart();
  const { toast } = useToast();
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<{
    code: string;
    discountAmount: number;
    description: string;
  } | null>(null);

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      shippingAddress: "",
      paymentMethod: "cod",
      discountCode: "",
      notes: "",
    },
  });

  const shippingFee = totalAmount >= 1000000 ? 0 : 50000;
  const discountAmount = appliedDiscount?.discountAmount || 0;
  const finalTotal = totalAmount + shippingFee - discountAmount;

  // Validate discount code
  const validateDiscountMutation = useMutation({
    mutationFn: async (code: string) => {
      const response = await apiRequest("POST", "/api/discount-codes/validate", {
        code,
        orderAmount: totalAmount,
      });
      return response.json();
    },
    onSuccess: (data) => {
      setAppliedDiscount({
        code: data.discountCode.code,
        discountAmount: data.discountAmount,
        description: data.discountCode.description,
      });
      form.setValue("discountCode", data.discountCode.code);
      toast({
        title: "Mã giảm giá hợp lệ",
        description: `Bạn được giảm ${data.discountAmount.toLocaleString()} VND`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Mã giảm giá không hợp lệ",
        description: error.message.split(': ')[1] || "Mã giảm giá không tồn tại hoặc đã hết hạn",
        variant: "destructive",
      });
    },
  });

  // Submit order
  const checkoutMutation = useMutation({
    mutationFn: async (data: CheckoutForm) => {
      const response = await apiRequest("POST", "/api/checkout", data);
      return response.json();
    },
    onSuccess: (order) => {
      toast({
        title: "Đặt hàng thành công",
        description: `Đơn hàng #${order.id.slice(-8)} đã được tạo thành công`,
      });
      clearCart();
      setLocation(`/orders`);
    },
    onError: (error: Error) => {
      toast({
        title: "Lỗi đặt hàng",
        description: error.message.split(': ')[1] || "Có lỗi xảy ra khi đặt hàng",
        variant: "destructive",
      });
    },
  });

  const handleApplyDiscount = () => {
    if (discountCode.trim()) {
      validateDiscountMutation.mutate(discountCode.trim());
    }
  };

  const handleRemoveDiscount = () => {
    setAppliedDiscount(null);
    setDiscountCode("");
    form.setValue("discountCode", "");
  };

  const onSubmit = (data: CheckoutForm) => {
    if (appliedDiscount) {
      data.discountCode = appliedDiscount.code;
    }
    checkoutMutation.mutate(data);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="text-center py-12">
          <CardContent>
            <h2 className="text-2xl font-semibold mb-4">Giỏ hàng trống</h2>
            <p className="text-muted-foreground mb-6">
              Bạn cần có sản phẩm trong giỏ hàng để tiến hành thanh toán.
            </p>
            <Button onClick={() => setLocation("/products")} data-testid="button-shop-now">
              Mua sắm ngay
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" data-testid="checkout-page">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/cart")} data-testid="button-back-to-cart">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-3xl font-serif font-bold text-foreground">
          Thanh toán
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Customer Information */}
              <Card data-testid="customer-info">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Thông tin khách hàng
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Họ và tên *</FormLabel>
                        <FormControl>
                          <Input placeholder="Nhập họ và tên" {...field} data-testid="input-customer-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="Nhập email" {...field} data-testid="input-customer-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="customerPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Số điện thoại *</FormLabel>
                          <FormControl>
                            <Input placeholder="Nhập số điện thoại" {...field} data-testid="input-customer-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card data-testid="shipping-info">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Địa chỉ giao hàng
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="shippingAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Địa chỉ *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Nhập địa chỉ giao hàng chi tiết (số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố)"
                            className="min-h-[100px]"
                            {...field}
                            data-testid="textarea-shipping-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card data-testid="payment-method">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Phương thức thanh toán
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-3"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="cod" id="cod" data-testid="radio-cod" />
                              <Label htmlFor="cod" className="flex-1 cursor-pointer">
                                <div className="flex items-center justify-between p-3 border rounded-lg">
                                  <div>
                                    <p className="font-medium">Thanh toán khi nhận hàng (COD)</p>
                                    <p className="text-sm text-muted-foreground">Thanh toán bằng tiền mặt khi nhận hàng</p>
                                  </div>
                                  <Truck className="w-5 h-5 text-muted-foreground" />
                                </div>
                              </Label>
                            </div>

                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="bank_transfer" id="bank_transfer" data-testid="radio-bank-transfer" />
                              <Label htmlFor="bank_transfer" className="flex-1 cursor-pointer">
                                <div className="flex items-center justify-between p-3 border rounded-lg">
                                  <div>
                                    <p className="font-medium">Chuyển khoản ngân hàng</p>
                                    <p className="text-sm text-muted-foreground">Chuyển khoản trước khi giao hàng</p>
                                  </div>
                                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                                </div>
                              </Label>
                            </div>

                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="momo" id="momo" data-testid="radio-momo" />
                              <Label htmlFor="momo" className="flex-1 cursor-pointer">
                                <div className="flex items-center justify-between p-3 border rounded-lg">
                                  <div>
                                    <p className="font-medium">Ví MoMo</p>
                                    <p className="text-sm text-muted-foreground">Thanh toán qua ví điện tử MoMo</p>
                                  </div>
                                  <div className="w-5 h-5 bg-pink-500 rounded"></div>
                                </div>
                              </Label>
                            </div>

                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="vnpay" id="vnpay" data-testid="radio-vnpay" />
                              <Label htmlFor="vnpay" className="flex-1 cursor-pointer">
                                <div className="flex items-center justify-between p-3 border rounded-lg">
                                  <div>
                                    <p className="font-medium">VNPay</p>
                                    <p className="text-sm text-muted-foreground">Thanh toán qua cổng VNPay</p>
                                  </div>
                                  <div className="w-5 h-5 bg-blue-500 rounded"></div>
                                </div>
                              </Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Notes */}
              <Card data-testid="order-notes">
                <CardContent className="pt-6">
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ghi chú đơn hàng (tùy chọn)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Nhập ghi chú cho đơn hàng (thời gian giao hàng, yêu cầu đặc biệt...)"
                            {...field}
                            data-testid="textarea-notes"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </form>
          </Form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4" data-testid="order-summary">
            <CardHeader>
              <CardTitle>Đơn hàng của bạn</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Order Items */}
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center" data-testid={`summary-item-${item.id}`}>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.product.name}</p>
                      <p className="text-muted-foreground text-xs">Số lượng: {item.quantity}</p>
                    </div>
                    <span className="font-medium">
                      {(parseFloat(item.product.price) * item.quantity).toLocaleString()} VND
                    </span>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Discount Code */}
              <div className="space-y-2">
                <Label htmlFor="discount-code">Mã giảm giá</Label>
                {appliedDiscount ? (
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div>
                      <p className="font-medium text-green-800">{appliedDiscount.code}</p>
                      <p className="text-sm text-green-600">{appliedDiscount.description}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRemoveDiscount}
                      data-testid="button-remove-discount"
                    >
                      Xóa
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      id="discount-code"
                      placeholder="Nhập mã giảm giá"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      data-testid="input-discount-code"
                    />
                    <Button
                      variant="outline"
                      onClick={handleApplyDiscount}
                      disabled={!discountCode.trim() || validateDiscountMutation.isPending}
                      data-testid="button-apply-discount"
                    >
                      {validateDiscountMutation.isPending ? "..." : "Áp dụng"}
                    </Button>
                  </div>
                )}
              </div>

              <Separator />

              {/* Order Totals */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Tạm tính:</span>
                  <span data-testid="summary-subtotal">{totalAmount.toLocaleString()} VND</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Phí vận chuyển:</span>
                  <span data-testid="summary-shipping">
                    {shippingFee === 0 ? 'Miễn phí' : `${shippingFee.toLocaleString()} VND`}
                  </span>
                </div>
                
                {appliedDiscount && (
                  <div className="flex justify-between text-green-600">
                    <span>Giảm giá:</span>
                    <span data-testid="summary-discount">-{discountAmount.toLocaleString()} VND</span>
                  </div>
                )}
                
                <Separator />
                
                <div className="flex justify-between text-lg font-semibold">
                  <span>Tổng cộng:</span>
                  <span className="text-primary" data-testid="summary-total">
                    {finalTotal.toLocaleString()} VND
                  </span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full gold-gradient text-primary-foreground hover:shadow-lg"
                onClick={form.handleSubmit(onSubmit)}
                disabled={checkoutMutation.isPending}
                data-testid="button-place-order"
              >
                {checkoutMutation.isPending ? "Đang xử lý..." : "Đặt hàng"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Bằng cách đặt hàng, bạn đồng ý với điều khoản sử dụng của chúng tôi
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
