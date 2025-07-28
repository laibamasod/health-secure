import MedicalHeader from "@/components/MedicalHeader";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SecurityCompliance from "@/components/SecurityCompliance";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <MedicalHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <SecurityCompliance />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L1 7v10c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V7L12 2z"/>
              </svg>
            </div>
            <span className="text-xl font-bold">HealthSecure</span>
          </div>
          <p className="text-background/80 mb-4">
            HIPAA-compliant healthcare platform protecting your health data with enterprise-grade security.
          </p>
          <p className="text-sm text-background/60">
            © 2024 HealthSecure. All rights reserved. HIPAA Compliant • SOC 2 Certified • GDPR Ready
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
