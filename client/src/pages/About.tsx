import { Award, Users, Heart, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    { icon: Award, title: "Quality First", description: "We never compromise on the quality of our products and materials." },
    { icon: Users, title: "Customer Focused", description: "Your satisfaction is our top priority. We're here to help every step of the way." },
    { icon: Heart, title: "Passion for Design", description: "We love what we do and it shows in every piece we create." },
    { icon: Leaf, title: "Sustainability", description: "Committed to using eco-friendly materials and sustainable practices." },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Panto</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're passionate about creating beautiful, functional furniture that transforms houses into homes.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded in 2020, Panto began with a simple mission: to make high-quality, beautifully designed furniture accessible to everyone. We believe that your living space should reflect your personality and lifestyle.
                </p>
                <p>
                  What started as a small workshop has grown into a beloved furniture brand, but our commitment to craftsmanship and customer satisfaction remains unchanged. Every piece we create is designed with care and built to last.
                </p>
                <p>
                  Today, we work with skilled artisans and use sustainable materials to create furniture that's not just beautiful, but also environmentally responsible.
                </p>
              </div>
            </div>
            <div className="bg-secondary/30 rounded-lg p-12 text-center">
              <div className="space-y-8">
                <div>
                  <p className="text-5xl font-bold text-primary mb-2">10,000+</p>
                  <p className="text-muted-foreground">Happy Customers</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-primary mb-2">500+</p>
                  <p className="text-muted-foreground">Products Designed</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-primary mb-2">4.9</p>
                  <p className="text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg">What drives us every day</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg">The passionate people behind Panto</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: "James Anderson", role: "Founder & CEO" },
              { name: "Maria Garcia", role: "Head of Design" },
              { name: "David Kim", role: "Operations Director" },
            ].map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="w-32 h-32 rounded-full bg-secondary/50 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-16 w-16 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
