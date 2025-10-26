import { Link } from "react-router-dom";
import { ArrowRight, Shield, Truck, Award, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-furniture.jpg";
import chair1 from "@/assets/chair-1.jpg";
import table1 from "@/assets/table-1.jpg";
import sofa1 from "@/assets/sofa-1.jpg";
import bookshelf1 from "@/assets/bookshelf-1.jpg";

const Index = () => {
  const featuredProducts = [
    { id: 1, name: "Modern Leather Chair", price: 399, image: chair1, category: "Chairs" },
    { id: 2, name: "Wooden Dining Table", price: 899, image: table1, category: "Tables" },
    { id: 3, name: "Comfort Sofa", price: 1299, image: sofa1, category: "Sofas" },
    { id: 4, name: "Scandinavian Bookshelf", price: 549, image: bookshelf1, category: "Storage" },
  ];

  const features = [
    { icon: Shield, title: "Quality Guarantee", description: "All products come with a 2-year warranty" },
    { icon: Truck, title: "Free Delivery", description: "Free shipping on orders over $500" },
    { icon: Award, title: "Best Materials", description: "Premium materials from sustainable sources" },
  ];

  const testimonials = [
    { name: "Sarah Johnson", rating: 5, text: "Absolutely love my new sofa! The quality is outstanding and delivery was quick." },
    { name: "Michael Chen", rating: 5, text: "Beautiful furniture at great prices. The customer service team was very helpful." },
    { name: "Emma Davis", rating: 5, text: "The dining table exceeded my expectations. Highly recommend Panto!" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/60" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Space with <span className="text-primary">Elegant Furniture</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Discover our curated collection of modern, comfortable, and sustainable furniture pieces.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg" className="group">
                <Link to="/shop">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground text-lg">Handpicked pieces for your perfect home</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardContent className="p-0">
                  <div className="aspect-square overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <p className="text-2xl font-bold text-primary">${product.price}</p>
                    <Button asChild className="w-full mt-4" variant="outline">
                      <Link to={`/product/${product.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/shop">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg">Real feedback from real customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Space?</h2>
          <p className="text-xl mb-8 opacity-90">Browse our collection and find the perfect pieces for your home</p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/shop">Start Shopping</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
