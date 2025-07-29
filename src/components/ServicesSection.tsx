import { Calendar, MessageSquare, FileText, Heart, Smartphone, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ServicesSection = () => {
  const services = [
    {
      icon: Calendar,
      title: "Online Appointments",
      description: "Schedule, reschedule, or cancel appointments with your healthcare providers. Receive automated reminders and confirmations.",
      features: ["24/7 Booking", "SMS Reminders", "Provider Matching"]
    },
    {
      icon: MessageSquare,
      title: "Secure Messaging",
      description: "Communicate directly with your healthcare team through encrypted messaging. Share documents and receive care updates.",
      features: ["End-to-End Encrypted", "File Sharing", "Read Receipts"]
    },
    {
      icon: FileText,
      title: "Health Records",
      description: "Access your complete medical history, lab results, prescriptions, and care plans in one secure location.",
      features: ["Complete History", "Lab Results", "Prescription Tracking"]
    },
    {
      icon: Heart,
      title: "Wellness Monitoring",
      description: "Track vital signs, medications, and health goals. Integration with popular fitness devices and health apps.",
      features: ["Vital Tracking", "Device Sync", "Health Goals"]
    },
    {
      icon: Smartphone,
      title: "Mobile Access",
      description: "Full platform functionality on mobile devices with biometric security and offline access to critical information.",
      features: ["Biometric Login", "Offline Access", "Push Notifications"]
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock technical support and emergency access protocols for urgent healthcare communication needs.",
      features: ["Live Chat", "Emergency Access", "Phone Support"]
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Healthcare Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital health services designed to streamline your healthcare 
            experience while maintaining the highest standards of privacy and security.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elevation transition-all duration-300 group border-0">
              <CardHeader className="pb-4">
                <div className="bg-primary text-primary-foreground p-4 rounded-lg w-fit mb-4 group-hover:animate-pulse-medical transition-all">
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span className="text-sm font-medium text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/payment-plans">
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                  >
                    View Plans
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-hero rounded-2xl p-8 lg:p-12 text-center shadow-elevation">
            <h3 className="text-2xl lg:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your Healthcare Experience?
            </h3>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of patients and providers who trust HealthSecure for secure, 
              efficient, and compliant healthcare communication.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-medical text-lg px-8"
              >
                Start Free Trial
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8"
              >
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;