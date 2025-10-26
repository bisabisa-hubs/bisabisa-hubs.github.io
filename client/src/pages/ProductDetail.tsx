import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import chair1 from "@/assets/chair-1.jpg";
import chair2 from "@/assets/chair-2.jpg";
import chair3 from "@/assets/chair-3.jpg";
import table1 from "@/assets/table-1.jpg";
import table2 from "@/assets/table-2.jpg";
import table3 from "@/assets/table-3.jpg";
import sofa1 from "@/assets/sofa-1.jpg";
import sofa2 from "@/assets/sofa-2.jpg";
import sofa3 from "@/assets/sofa-3.jpg";
import bookshelf1 from "@/assets/bookshelf-1.jpg";
import wardrobe1 from "@/assets/wardrobe-1.jpg";
import tvStand1 from "@/assets/tv-stand-1.jpg";
import lamp1 from "@/assets/lamp-1.jpg";
import floorLamp1 from "@/assets/floor-lamp-1.jpg";
import pendantLight1 from "@/assets/pendant-light-1.jpg";
import officeChair1 from "@/assets/office-chair-1.jpg";
import officeDesk1 from "@/assets/office-desk-1.jpg";
import bookcase1 from "@/assets/bookcase-1.jpg";

const ProductDetail = () => {
  const { id } = useParams();

  const products = [
    // Chairs
    { 
      id: 1, 
      name: "Modern Leather Chair", 
      price: 399, 
      image: chair1, 
      category: "Chairs",
      description: "Elegant modern armchair crafted from premium brown leather with solid wooden legs. Perfect for living rooms and reading corners.",
      features: ["Premium leather upholstery", "Solid wood legs", "Ergonomic design", "Weight capacity: 250 lbs"],
      dimensions: "32\" W x 34\" D x 35\" H"
    },
    { 
      id: 7, 
      name: "Minimalist Dining Chair", 
      price: 349, 
      image: chair2, 
      category: "Chairs",
      description: "Contemporary dining chair with beige fabric cushion and light wooden legs. Scandinavian-inspired design for modern homes.",
      features: ["Fabric cushioned seat", "Wooden legs", "Lightweight design", "Stackable"],
      dimensions: "18\" W x 20\" D x 32\" H"
    },
    { 
      id: 8, 
      name: "Velvet Accent Chair", 
      price: 599, 
      image: chair3, 
      category: "Chairs",
      description: "Luxurious velvet armchair in deep blue with gold metal legs. Statement piece for any room.",
      features: ["Premium velvet upholstery", "Gold metal legs", "Tufted backrest", "High-density foam"],
      dimensions: "30\" W x 32\" D x 33\" H"
    },
    { 
      id: 9, 
      name: "Classic Armchair", 
      price: 449, 
      image: chair1, 
      category: "Chairs",
      description: "Timeless armchair design with comfortable seating and sturdy construction.",
      features: ["Durable upholstery", "Solid frame", "Comfortable armrests", "Easy to clean"],
      dimensions: "32\" W x 34\" D x 35\" H"
    },
    
    // Tables
    { 
      id: 2, 
      name: "Wooden Dining Table", 
      price: 899, 
      image: table1, 
      category: "Tables",
      description: "Beautiful dining table with natural wood finish. Modern minimalist design that seats 6-8 people comfortably.",
      features: ["Natural oak wood", "Seats 6-8 people", "Easy to clean", "Scratch-resistant finish"],
      dimensions: "72\" W x 36\" D x 30\" H"
    },
    { 
      id: 10, 
      name: "Marble Coffee Table", 
      price: 649, 
      image: table2, 
      category: "Tables",
      description: "Elegant round coffee table with white marble top and black metal base. Perfect centerpiece for living rooms.",
      features: ["Genuine marble top", "Metal frame", "Modern design", "Easy to maintain"],
      dimensions: "36\" Diameter x 18\" H"
    },
    { 
      id: 11, 
      name: "Console Table", 
      price: 499, 
      image: table3, 
      category: "Tables",
      description: "Scandinavian style console table with light oak wood and storage drawers. Perfect for entryways.",
      features: ["Oak wood construction", "2 storage drawers", "Lower shelf", "Minimalist design"],
      dimensions: "48\" W x 14\" D x 32\" H"
    },
    { 
      id: 12, 
      name: "Side Table", 
      price: 299, 
      image: table1, 
      category: "Tables",
      description: "Compact side table with natural wood finish. Versatile piece for any room.",
      features: ["Solid wood", "Compact size", "Multiple uses", "Easy assembly"],
      dimensions: "20\" W x 20\" D x 24\" H"
    },
    
    // Sofas
    { 
      id: 3, 
      name: "Comfort Sofa", 
      price: 1299, 
      image: sofa1, 
      category: "Sofas",
      description: "Contemporary fabric sofa in warm beige. Clean modern lines with plush cushioning for ultimate comfort.",
      features: ["Premium fabric upholstery", "Removable cushions", "Solid hardwood frame", "Seats 3-4 people"],
      dimensions: "84\" W x 36\" D x 32\" H"
    },
    { 
      id: 13, 
      name: "L-Shaped Sectional", 
      price: 1899, 
      image: sofa2, 
      category: "Sofas",
      description: "Spacious L-shaped sectional sofa in gray fabric. Perfect for large living rooms with chaise lounge.",
      features: ["Modular design", "Chaise lounge included", "Seats 5-6 people", "Durable fabric"],
      dimensions: "120\" W x 85\" D x 32\" H"
    },
    { 
      id: 14, 
      name: "Velvet Loveseat", 
      price: 999, 
      image: sofa3, 
      category: "Sofas",
      description: "Stylish velvet loveseat in mustard yellow. Mid-century modern design with wooden legs.",
      features: ["Velvet upholstery", "Wooden legs", "Seats 2 people", "Statement piece"],
      dimensions: "60\" W x 32\" D x 30\" H"
    },
    { 
      id: 15, 
      name: "Modern Sofa Bed", 
      price: 1499, 
      image: sofa1, 
      category: "Sofas",
      description: "Versatile sofa bed with easy conversion mechanism. Perfect for guests.",
      features: ["Converts to bed", "Storage compartment", "Comfortable mattress", "Easy mechanism"],
      dimensions: "84\" W x 36\" D x 32\" H"
    },
    
    // Storage
    { 
      id: 4, 
      name: "Scandinavian Bookshelf", 
      price: 549, 
      image: bookshelf1, 
      category: "Storage",
      description: "Stylish bookshelf with a minimalist Scandinavian design. Multiple compartments for books and decorative items.",
      features: ["Light wood finish", "12 compartments", "Angled legs", "Easy assembly"],
      dimensions: "48\" W x 16\" D x 60\" H"
    },
    { 
      id: 16, 
      name: "Walnut Wardrobe", 
      price: 1299, 
      image: wardrobe1, 
      category: "Storage",
      description: "Spacious wardrobe with sliding doors in rich walnut finish. Ample storage for clothing and accessories.",
      features: ["Sliding doors", "Hanging rod", "Shelving included", "Walnut finish"],
      dimensions: "60\" W x 24\" D x 80\" H"
    },
    { 
      id: 17, 
      name: "TV Media Console", 
      price: 699, 
      image: tvStand1, 
      category: "Storage",
      description: "Modern TV stand with open shelves and drawers. Perfect for media equipment and storage.",
      features: ["Cable management", "Multiple compartments", "Sturdy construction", "Modern design"],
      dimensions: "72\" W x 18\" D x 24\" H"
    },
    { 
      id: 18, 
      name: "Storage Cabinet", 
      price: 449, 
      image: bookshelf1, 
      category: "Storage",
      description: "Versatile storage cabinet with adjustable shelves. Perfect for any room.",
      features: ["Adjustable shelves", "Multiple compartments", "Easy assembly", "Versatile design"],
      dimensions: "36\" W x 16\" D x 48\" H"
    },
    
    // Lighting
    { 
      id: 5, 
      name: "Brass Desk Lamp", 
      price: 179, 
      image: lamp1, 
      category: "Lighting",
      description: "Modern minimalist desk lamp with elegant brass finish and curved design. Perfect for desks and side tables.",
      features: ["Brass finish", "Adjustable neck", "LED compatible", "On/off switch"],
      dimensions: "12\" W x 8\" D x 18\" H"
    },
    { 
      id: 19, 
      name: "Tripod Floor Lamp", 
      price: 299, 
      image: floorLamp1, 
      category: "Lighting",
      description: "Contemporary floor lamp with wooden tripod legs and white fabric shade. Perfect ambient lighting.",
      features: ["Wooden legs", "Fabric shade", "Stable base", "E26 bulb compatible"],
      dimensions: "20\" W x 20\" D x 62\" H"
    },
    { 
      id: 20, 
      name: "Pendant Light", 
      price: 249, 
      image: pendantLight1, 
      category: "Lighting",
      description: "Geometric pendant ceiling light with brass frame and glass shade. Modern statement piece.",
      features: ["Brass frame", "Glass shade", "Adjustable height", "Easy installation"],
      dimensions: "12\" W x 12\" D x 14\" H"
    },
    { 
      id: 21, 
      name: "Table Lamp Set", 
      price: 199, 
      image: lamp1, 
      category: "Lighting",
      description: "Set of two matching table lamps. Perfect for bedrooms and living rooms.",
      features: ["Set of 2", "Matching design", "LED compatible", "Compact size"],
      dimensions: "10\" W x 8\" D x 16\" H (each)"
    },
    
    // Office
    { 
      id: 6, 
      name: "Executive Office Chair", 
      price: 599, 
      image: officeChair1, 
      category: "Office",
      description: "Comfortable ergonomic office chair in brown leather. Premium construction for all-day comfort.",
      features: ["Ergonomic design", "Height adjustable", "Lumbar support", "360° swivel"],
      dimensions: "26\" W x 28\" D x 44\" H"
    },
    { 
      id: 22, 
      name: "Executive Desk", 
      price: 899, 
      image: officeDesk1, 
      category: "Office",
      description: "Professional executive desk with drawers in dark walnut wood. Perfect for home offices.",
      features: ["4 drawers", "Cable management", "Scratch-resistant", "Spacious work surface"],
      dimensions: "60\" W x 30\" D x 30\" H"
    },
    { 
      id: 23, 
      name: "Office Bookcase", 
      price: 549, 
      image: bookcase1, 
      category: "Office",
      description: "Modern office bookcase with metal frame and wooden shelves. Perfect for organizing files and books.",
      features: ["Metal frame", "Wooden shelves", "Open design", "Sturdy construction"],
      dimensions: "48\" W x 16\" D x 72\" H"
    },
    { 
      id: 24, 
      name: "Ergonomic Chair", 
      price: 699, 
      image: officeChair1, 
      category: "Office",
      description: "Premium ergonomic office chair with advanced lumbar support and adjustable features.",
      features: ["Advanced ergonomics", "Fully adjustable", "Breathable mesh", "10-year warranty"],
      dimensions: "26\" W x 28\" D x 46\" H"
    },
  ];

  const product = products.find(p => p.id === parseInt(id || "1")) || products[0];

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <Button asChild variant="ghost" className="mb-8">
          <Link to="/shop">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            
            <div className="flex items-center mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <span className="ml-2 text-muted-foreground">(48 reviews)</span>
            </div>

            <p className="text-4xl font-bold text-primary mb-6">${product.price}</p>

            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="mb-8">
              <h3 className="font-semibold text-lg mb-4">Features:</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-primary mr-3" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold text-lg mb-2">Dimensions:</h3>
              <p className="text-muted-foreground">{product.dimensions}</p>
            </div>

            <Button size="lg" className="w-full md:w-auto">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {products.slice(0, 4).map((relatedProduct) => (
              <Card key={relatedProduct.id} className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardContent className="p-0">
                  <div className="aspect-square overflow-hidden rounded-t-lg">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2">{relatedProduct.name}</h3>
                    <p className="text-xl font-bold text-primary">${relatedProduct.price}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
