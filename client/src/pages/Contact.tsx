import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send,
  Facebook,
  Instagram,
  Youtube,
  Zap
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(1, "Tên là bắt buộc"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().min(10, "Số điện thoại phải có ít nhất 10 số"),
  subject: z.string().min(1, "Chủ đề là bắt buộc"),
  message: z.string().min(10, "Tin nhắn phải có ít nhất 10 ký tự"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit contact form');
      }
      
      toast({
        title: "Gửi tin nhắn thành công",
        description: "Chúng tôi sẽ phản hồi trong vòng 24 giờ.",
      });
      
      form.reset();
    } catch (error) {
      toast({
        title: "Lỗi",
        description: "Có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Địa chỉ",
      content: "192 Dương Quang Đông, phường Hòa Thuận, tỉnh Vĩnh Long",
      subContent: "Văn phòng chính"
    },
    {
      icon: Phone,
      title: "Điện thoại",
      content: "+84 0975110919",
      subContent: "Hotline hỗ trợ 24/7"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@draviet.vn",
      subContent: "Hỗ trợ khách hàng"
    },
    {
      icon: Clock,
      title: "Giờ làm việc",
      content: "8:00 - 22:00",
      subContent: "Thứ 2 - Chủ nhật"
    }
  ];

  const socialLinks = [
    { icon: Facebook, name: "Facebook", url: "#", color: "text-blue-600" },
    { icon: Instagram, name: "Instagram", url: "#", color: "text-pink-600" },
    { icon: Youtube, name: "YouTube", url: "#", color: "text-red-600" },
    { icon: Zap, name: "Zalo", url: "#", color: "text-blue-500" }
  ];

  const faqs = [
    {
      question: "Yến sào có tác dụng gì?",
      answer: "Yến sào giúp bổ dưỡng, tăng cường sức khỏe, làm đẹp da và cải thiện hệ miễn dịch."
    },
    {
      question: "Làm thế nào để bảo quản yến sào?",
      answer: "Bảo quản ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và độ ẩm cao."
    },
    {
      question: "Yến sào có phù hợp với trẻ em không?",
      answer: "Yến sào phù hợp với trẻ em từ 6 tháng tuổi trở lên, giúp bổ sung dinh dưỡng."
    },
    {
      question: "Thời gian giao hàng là bao lâu?",
      answer: "Giao hàng trong 2-4 giờ tại TP.HCM và 1-2 ngày toàn quốc."
    }
  ];

  return (
    <div data-testid="contact-page">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-background to-muted" data-testid="contact-hero">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Liên Hệ Với Chúng Tôi
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy để lại thông tin để được tư vấn tốt nhất.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow" data-testid={`contact-info-${index}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2" data-testid={`contact-info-title-${index}`}>
                      {info.title}
                    </h3>
                    <p className="font-medium text-foreground" data-testid={`contact-info-content-${index}`}>
                      {info.content}
                    </p>
                    <p className="text-sm text-muted-foreground" data-testid={`contact-info-subcontent-${index}`}>
                      {info.subContent}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-card" data-testid="contact-form-section">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card data-testid="contact-form">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">Gửi Tin Nhắn</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Họ và tên *</FormLabel>
                              <FormControl>
                                <Input placeholder="Nhập họ và tên" {...field} data-testid="input-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Số điện thoại *</FormLabel>
                              <FormControl>
                                <Input placeholder="Nhập số điện thoại" {...field} data-testid="input-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="Nhập email" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Chủ đề *</FormLabel>
                            <FormControl>
                              <Input placeholder="Nhập chủ đề tin nhắn" {...field} data-testid="input-subject" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tin nhắn *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Nhập nội dung tin nhắn..."
                                className="min-h-[120px]"
                                {...field}
                                data-testid="textarea-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full gold-gradient text-primary-foreground hover:shadow-lg"
                        data-testid="button-submit-contact"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        {isSubmitting ? "Đang gửi..." : "Gửi tin nhắn"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Map & Social */}
            <div className="space-y-6">
              {/* Map */}
              <Card data-testid="contact-map">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Vị Trí Cửa Hàng</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Bản đồ sẽ được tích hợp tại đây</p>
                      <p className="text-sm text-muted-foreground">192 Dương Quang Đông, phường Hòa Thuận, tỉnh Vĩnh Long</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card data-testid="contact-social">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Kết Nối Với Chúng Tôi</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.url}
                          className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted transition-colors"
                          data-testid={`social-link-${social.name.toLowerCase()}`}
                        >
                          <Icon className={`w-6 h-6 ${social.color}`} />
                          <span className="font-medium">{social.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Methods */}
              <Card data-testid="contact-methods">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Các Cách Liên Hệ Khác</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-green-800">Zalo Chat</p>
                      <p className="text-sm text-green-600">Nhắn tin trực tiếp qua Zalo</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <Facebook className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-blue-800">Messenger</p>
                      <p className="text-sm text-blue-600">Chat qua Facebook Messenger</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-background" data-testid="contact-faq">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Câu Hỏi Thường Gặp
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Một số câu hỏi phổ biến từ khách hàng về sản phẩm và dịch vụ
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <Card key={index} data-testid={`faq-${index}`}>
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-foreground mb-3" data-testid={`faq-question-${index}`}>
                    {faq.question}
                  </h4>
                  <p className="text-muted-foreground" data-testid={`faq-answer-${index}`}>
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">
              Không tìm thấy câu trả lời? Hãy liên hệ trực tiếp với chúng tôi.
            </p>
            <Button variant="outline" data-testid="button-more-questions">
              Đặt câu hỏi khác
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
