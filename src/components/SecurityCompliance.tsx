import { Shield, Lock, Eye, FileCheck, Server, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import securityBadge from "@/assets/security-badge.jpg";

const SecurityCompliance = () => {
  const securityFeatures = [
    {
      icon: Shield,
      title: "HIPAA Compliance",
      description: "Full HIPAA compliance with comprehensive Business Associate Agreements (BAA) for all data handling.",
      badge: "Certified"
    },
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description: "256-bit AES encryption for data at rest and TLS 1.3 for data in transit. Zero-knowledge architecture.",
      badge: "256-bit AES"
    },
    {
      icon: Eye,
      title: "Access Controls",
      description: "Role-based access controls with multi-factor authentication and audit logging for all user activities.",
      badge: "MFA Required"
    },
    {
      icon: FileCheck,
      title: "SOC 2 Type II",
      description: "Annual SOC 2 Type II compliance audits ensuring the highest standards of security and availability.",
      badge: "Audited"
    },
    {
      icon: Server,
      title: "Secure Infrastructure",
      description: "AWS-hosted infrastructure with dedicated VPCs, intrusion detection, and 24/7 security monitoring.",
      badge: "AWS Hosted"
    },
    {
      icon: Users,
      title: "Privacy by Design",
      description: "Data minimization, purpose limitation, and user consent management built into every system component.",
      badge: "GDPR Ready"
    }
  ];

  return (
    <section id="security" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src={securityBadge} 
              alt="HIPAA Security Compliance Badge" 
              className="w-20 h-20 rounded-lg shadow-medical"
            />
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Security & Compliance
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Your health data deserves the highest level of protection. Our platform 
            exceeds industry standards with comprehensive security measures and 
            regulatory compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {securityFeatures.map((feature, index) => (
            <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elevation transition-all duration-300 animate-fade-in border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Compliance Certifications */}
        <div className="bg-gradient-card rounded-2xl p-8 shadow-elevation">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Regulatory Compliance & Certifications
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We maintain the highest standards of compliance with healthcare regulations 
              and security frameworks.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-3">
              <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-foreground">HIPAA</h4>
              <p className="text-sm text-muted-foreground">Health Insurance Portability & Accountability Act</p>
            </div>
            <div className="space-y-3">
              <div className="bg-success text-success-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <FileCheck className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-foreground">SOC 2 Type II</h4>
              <p className="text-sm text-muted-foreground">System & Organization Controls</p>
            </div>
            <div className="space-y-3">
              <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Lock className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-foreground">GDPR</h4>
              <p className="text-sm text-muted-foreground">General Data Protection Regulation</p>
            </div>
            <div className="space-y-3">
              <div className="bg-warning text-warning-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Server className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-foreground">NIST</h4>
              <p className="text-sm text-muted-foreground">Cybersecurity Framework</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityCompliance;