import { Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { createCheckoutSession } from "@/lib/api";

const PaymentPlans = () => {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      period: "per month",
      description: "Essential healthcare services for individuals",
      features: [
        "Online Appointments",
        "Basic Health Records",
        "Secure Messaging",
        "Email Support",
        "Mobile Access"
      ],
      buttonText: "Get Started",
      popular: false
    },
    {
      name: "Pro",
      price: "$79",
      period: "per month",
      description: "Advanced features for healthcare professionals",
      features: [
        "Everything in Basic",
        "Advanced Analytics",
        "Priority Support",
        "Wellness Monitoring",
        "Custom Integrations",
        "API Access",
        "Advanced Security"
      ],
      buttonText: "Start Pro Trial",
      popular: true
    },
    {
      name: "Premium",
      price: "$149",
      period: "per month",
      description: "Enterprise-grade solution for large practices",
      features: [
        "Everything in Pro",
        "Dedicated Account Manager",
        "Custom Branding",
        "Advanced Compliance Tools",
        "24/7 Phone Support",
        "On-site Training",
        "Custom Workflows"
      ],
      buttonText: "Contact Sales",
      popular: false
    }
  ];

  const navigate = useNavigate();

  const checkoutMutation = useMutation({
    mutationFn: ({ plan, price }: { plan: string; price: number }) => createCheckoutSession({ plan, price }),
    onSuccess: (data) => {
      console.log(data); // For debugging, see the full response
      if (data?.response?.status === 200) {
        const url = data?.response?.result?.url;
        window.location.href = url;
      } else {
        console.log("No checkout URL returned from API.");
      }
    },
    onError: (error: any) => {
      if (error?.code === "NO_AUTH") {
        navigate("/patient-login");
      } else {
        console.log(error.message || "Failed to start checkout. Please try again.");
      }
    },
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-hero text-primary-foreground py-8">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground hover:text-primary-foreground/80 transition-colors mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-4">
              Choose Your Healthcare Plan
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
              Select the perfect plan for your healthcare needs. All plans include HIPAA compliance 
              and enterprise-grade security.
            </p>
          </div>
        </div>
      </header>

      {/* Pricing Plans */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative bg-gradient-card shadow-card hover:shadow-elevation transition-all duration-300 border-0 ${
                  plan.popular ? 'ring-2 ring-primary transform scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-6 py-2 text-sm font-bold">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </CardTitle>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <div className="bg-success text-background p-1 rounded-full">
                          <Check className="h-3 w-3" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    className={`w-full text-lg py-6 ${
                      plan.popular 
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-medical' 
                        : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => {
                      // Remove $ and convert to cents
                      const priceInCents = Math.round(Number(plan.price.replace("$", "")) * 100);
                      checkoutMutation.mutate({ plan: plan.name, price: priceInCents });
                    }}
                    disabled={checkoutMutation.isPending}
                  >
                    {checkoutMutation.isPending ? "Redirecting..." : plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-muted/50 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                All Plans Include
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span>SOC 2 Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span>99.9% Uptime SLA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span>End-to-End Encryption</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span>30-Day Free Trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  <span>Cancel Anytime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentPlans;