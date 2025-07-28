import { Phone, Mail, MapPin, Clock, Shield, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions about our HIPAA-compliant platform? Our security and 
            compliance experts are here to help you understand how we protect your health data.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="bg-gradient-card shadow-card border-0">
                <CardHeader className="pb-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mb-3">
                    <Phone className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground">
                    Emergency Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary mb-2">(555) 123-HEALTH</p>
                  <p className="text-sm text-muted-foreground">Available 24/7 for urgent issues</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card border-0">
                <CardHeader className="pb-4">
                  <div className="bg-success text-success-foreground p-3 rounded-lg w-fit mb-3">
                    <Mail className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground">
                    General Inquiries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold text-foreground mb-2">support@healthsecure.com</p>
                  <p className="text-sm text-muted-foreground">Response within 2 hours</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card border-0">
                <CardHeader className="pb-4">
                  <div className="bg-accent text-accent-foreground p-3 rounded-lg w-fit mb-3">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground">
                    Main Office
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground font-medium mb-2">123 Healthcare Blvd</p>
                  <p className="text-sm text-muted-foreground">Medical District, HD 12345</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card border-0">
                <CardHeader className="pb-4">
                  <div className="bg-warning text-warning-foreground p-3 rounded-lg w-fit mb-3">
                    <Clock className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground">
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground font-medium mb-1">Mon-Fri: 8:00 AM - 6:00 PM</p>
                  <p className="text-sm text-muted-foreground">Emergency support 24/7</p>
                </CardContent>
              </Card>
            </div>

            {/* Security Notice */}
            <Card className="bg-gradient-primary text-primary-foreground shadow-elevation border-0">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Shield className="h-8 w-8 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold mb-2">Secure Communication Notice</h3>
                    <p className="text-primary-foreground/90 leading-relaxed">
                      All communications through this platform are HIPAA-compliant and encrypted. 
                      For urgent medical emergencies, please call 911 or visit your nearest emergency room.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-gradient-card shadow-elevation border-0">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    Send Secure Message
                  </CardTitle>
                  <p className="text-muted-foreground">We'll respond within 2 business hours</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">First Name</label>
                  <Input placeholder="John" className="border-input" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Last Name</label>
                  <Input placeholder="Doe" className="border-input" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email Address</label>
                <Input type="email" placeholder="john.doe@example.com" className="border-input" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Organization</label>
                <Input placeholder="Healthcare Provider Name" className="border-input" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Subject</label>
                <Input placeholder="HIPAA Compliance Question" className="border-input" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <Textarea 
                  placeholder="Please describe your inquiry or requirements..."
                  className="min-h-32 border-input"
                />
              </div>

              <div className="flex items-start gap-3 p-4 bg-success/10 rounded-lg">
                <Shield className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">
                  This form is encrypted and HIPAA-compliant. However, please do not include 
                  personal health information (PHI) in your message.
                </p>
              </div>

              <Button className="w-full bg-gradient-primary hover:bg-primary-hover shadow-medical text-lg py-6">
                Send Secure Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;