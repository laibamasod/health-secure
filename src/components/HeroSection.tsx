import { Shield, CheckCircle, Lock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-medical.jpg";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Healthcare professionals in modern medical facility" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-success text-success-foreground p-2 rounded-full animate-pulse-medical">
                <Shield className="h-6 w-6" />
              </div>
              <span className="bg-success/10 text-success font-semibold px-3 py-1 rounded-full text-sm">
                HIPAA Compliant Platform
              </span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Secure Healthcare
              <span className="block text-primary">For Everyone</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Experience the future of healthcare with our HIPAA-compliant platform. 
              Secure patient portals, encrypted communications, and comprehensive 
              health management tools designed with privacy at the core.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                asChild
                size="lg" 
                className="bg-gradient-primary hover:bg-primary-hover shadow-medical text-lg px-8 py-6"
              >
                <Link to="/patient-login">Access Patient Portal</Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Schedule Appointment
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="bg-card p-4 rounded-lg shadow-card mb-2">
                  <Lock className="h-8 w-8 text-primary mx-auto" />
                </div>
                <p className="text-sm font-medium text-foreground">256-bit Encryption</p>
              </div>
              <div className="text-center">
                <div className="bg-card p-4 rounded-lg shadow-card mb-2">
                  <CheckCircle className="h-8 w-8 text-success mx-auto" />
                </div>
                <p className="text-sm font-medium text-foreground">HIPAA Certified</p>
              </div>
              <div className="text-center">
                <div className="bg-card p-4 rounded-lg shadow-card mb-2">
                  <FileText className="h-8 w-8 text-primary mx-auto" />
                </div>
                <p className="text-sm font-medium text-foreground">SOC 2 Compliant</p>
              </div>
            </div>
          </div>

          {/* Hero Card */}
          <div className="animate-fade-in">
            <Card className="bg-gradient-card shadow-elevation border-0">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Patient Portal Access</h3>
                  <p className="text-muted-foreground">Secure login to your health records</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-success/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                    <span className="text-foreground font-medium">View Lab Results</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">Secure Messaging</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-accent/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-foreground font-medium">Appointment Scheduling</span>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-gradient-primary hover:bg-primary-hover shadow-medical">
                  Get Started Today
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;