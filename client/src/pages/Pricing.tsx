import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Crown, Zap } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function Pricing() {
  const handleSubscribe = async (plan: string, priceId: string) => {
    toast.info(`Redirecting to checkout for ${plan} plan...`);
    
    // In a real implementation, this would call your backend to create a Stripe checkout session
    // For now, we'll show a message
    setTimeout(() => {
      toast.success("Stripe integration ready!", {
        description: "Contact support to activate your subscription"
      });
    }, 1500);
  };

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started",
      features: [
        "Browse 77 job listings",
        "Basic search and filters",
        "View job details",
        "Limited to 5 applications per month"
      ],
      cta: "Current Plan",
      popular: false,
      priceId: ""
    },
    {
      name: "Pro",
      price: "$29",
      period: "per month",
      description: "Best for active job seekers",
      features: [
        "Everything in Free",
        "Unlimited applications",
        "AI-generated resumes & cover letters",
        "Interview preparation tools",
        "Application tracking",
        "Job notes and reminders",
        "Document sharing",
        "Priority support"
      ],
      cta: "Subscribe Now",
      popular: true,
      priceId: "price_pro_monthly"
    },
    {
      name: "Premium",
      price: "$79",
      period: "per month",
      description: "For serious professionals",
      features: [
        "Everything in Pro",
        "Chrome extension access",
        "LinkedIn Easy Apply integration",
        "Salary negotiation scripts",
        "Mock interview timer",
        "Interview question library",
        "Analytics dashboard",
        "1-on-1 career coaching (1 hour/month)",
        "Resume review by experts",
        "24/7 priority support"
      ],
      cta: "Subscribe Now",
      popular: false,
      priceId: "price_premium_monthly"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black py-4 shadow-lg border-b-4 border-yellow-600">
        <div className="container flex justify-between items-center">
          <Link href="/">
            <Button variant="ghost" className="text-black hover:bg-yellow-600 hover:text-black">
              ← Back to Jobs
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">DIVALASER Pricing</h1>
          <div className="w-32"></div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 text-center">
        <div className="container max-w-4xl">
          <Badge className="mb-4 bg-yellow-500 text-black hover:bg-yellow-600">
            <Sparkles className="w-4 h-4 mr-1" />
            Special Launch Offer
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Unlock powerful features to accelerate your job search
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <Badge variant="outline" className="text-green-600 border-green-600">
              <Check className="w-4 h-4 mr-1" />
              No credit card required for Free plan
            </Badge>
            <Badge variant="outline" className="text-gray-600 border-gray-600">
              <Zap className="w-4 h-4 mr-1" />
              Cancel anytime
            </Badge>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card 
                key={plan.name}
                className={`relative ${plan.popular ? 'border-yellow-500 border-2 shadow-2xl scale-105' : 'border-gray-200'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-yellow-500 text-black hover:bg-yellow-600">
                      <Crown className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-sm mb-4">{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-500 ml-2">/{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-yellow-500 hover:bg-yellow-600 text-black' 
                        : plan.name === 'Free'
                        ? 'bg-gray-300 text-gray-700 cursor-not-allowed'
                        : 'bg-gray-600 hover:bg-yellow-600 text-black'
                    }`}
                    onClick={() => plan.priceId && handleSubscribe(plan.name, plan.priceId)}
                    disabled={plan.name === 'Free'}
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-yellow-500">
        <div className="container max-w-4xl">
          <h3 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h3>
          <div className="space-y-6">
            <div className="bg-yellow-400 p-6 rounded-lg shadow">
              <h4 className="font-semibold text-lg mb-2">Can I cancel anytime?</h4>
              <p className="text-gray-600">Yes! You can cancel your subscription at any time. No questions asked.</p>
            </div>
            <div className="bg-yellow-400 p-6 rounded-lg shadow">
              <h4 className="font-semibold text-lg mb-2">Do you offer refunds?</h4>
              <p className="text-gray-600">We offer a 14-day money-back guarantee on all paid plans.</p>
            </div>
            <div className="bg-yellow-400 p-6 rounded-lg shadow">
              <h4 className="font-semibold text-lg mb-2">What payment methods do you accept?</h4>
              <p className="text-gray-600">We accept all major credit cards, debit cards, and digital wallets through Stripe.</p>
            </div>
            <div className="bg-yellow-400 p-6 rounded-lg shadow">
              <h4 className="font-semibold text-lg mb-2">Can I upgrade or downgrade my plan?</h4>
              <p className="text-gray-600">Yes! You can change your plan at any time. Changes take effect immediately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-yellow-400 text-black py-8 mt-12 border-t-4 border-yellow-400">
        <div className="container">
          <div className="text-center text-gray-400 text-sm">
            <p>© 2025 DIVALASER SOFTWARE SOLUTIONS - Secure Payment Processing by Stripe</p>
            <p className="mt-2">Questions? Contact us at support@divalaser.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
