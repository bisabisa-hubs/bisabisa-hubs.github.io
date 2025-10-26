import { Truck, Wrench, Ruler, Headphones, Package, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Services = () => {
  const services = [
    {
      icon: Truck,
      title: "Free Delivery",
      description: "We offer complimentary delivery on all orders over $500. Our professional delivery team ensures your furniture arrives safely and on time.",
      features: ["Orders over $500", "Professional handling", "Scheduled delivery", "Tracking available"]
    },
    {
      icon: Wrench,
      title: "Assembly Service",
      description: "Don't want to assemble it yourself? Our expert team can assemble your furniture quickly and professionally at your location.",
      features: ["Professional assembly", "All tools included", "Quick turnaround", "Debris removal"]
    },
    {
      icon: Ruler,
      title: "Custom Design",
      description: "Need something specific? We offer custom furniture design services to match your exact requirements and space dimensions.",
      features: ["Personalized design", "Material selection", "3D visualization", "Perfect fit guarantee"]
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Our dedicated customer support team is available around the clock to answer your questions and assist with any concerns.",
      features: ["Round-the-clock support", "Expert advice", "Order tracking", "Issue resolution"]
    },
    {
      icon: Package,
      title: "White Glove Service",
      description: "Premium delivery service including unpacking, assembly, placement, and removal of all packaging materials.",
      features: ["Premium service", "Full setup", "Placement assistance", "Clean removal"]
    },
    {
      icon: RefreshCw,
      title: "Easy Returns",
      description: "Not satisfied? We offer hassle-free returns within 30 days of purchase. Your satisfaction is our priority.",
      features: ["30-day returns", "Full refund", "Free pickup", "No questions asked"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We go beyond just selling furniture. Discover our comprehensive services designed to make your experience seamless.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Simple steps to get your furniture</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Browse & Select", description: "Explore our collection and choose your favorite pieces" },
              { step: "02", title: "Place Order", description: "Add to cart and complete your secure checkout" },
              { step: "03", title: "Schedule Delivery", description: "Choose your preferred delivery date and time" },
              { step: "04", title: "Enjoy", description: "We deliver, assemble (if needed), and you enjoy!" },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-primary/20 mb-4">{step.step}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="border-0 shadow-lg bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Need Help Choosing?</h2>
              <p className="text-xl mb-8 opacity-90">
                Our team of experts is ready to assist you in finding the perfect furniture for your space.
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">Contact Us Today</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
