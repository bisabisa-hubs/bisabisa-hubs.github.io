import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Chairs", "Tables", "Sofas", "Storage", "Lighting", "Office"];

  const products = [
    // Chairs
    { id: 1, name: "Modern Leather Chair", price: 399, image: chair1, category: "Chairs" },
    { id: 7, name: "Minimalist Dining Chair", price: 349, image: chair2, category: "Chairs" },
    { id: 8, name: "Velvet Accent Chair", price: 599, image: chair3, category: "Chairs" },
    { id: 9, name: "Classic Armchair", price: 449, image: chair1, category: "Chairs" },
    
    // Tables
    { id: 2, name: "Wooden Dining Table", price: 899, image: table1, category: "Tables" },
    { id: 10, name: "Marble Coffee Table", price: 649, image: table2, category: "Tables" },
    { id: 11, name: "Console Table", price: 499, image: table3, category: "Tables" },
    { id: 12, name: "Side Table", price: 299, image: table1, category: "Tables" },
    
    // Sofas
    { id: 3, name: "Comfort Sofa", price: 1299, image: sofa1, category: "Sofas" },
    { id: 13, name: "L-Shaped Sectional", price: 1899, image: sofa2, category: "Sofas" },
    { id: 14, name: "Velvet Loveseat", price: 999, image: sofa3, category: "Sofas" },
    { id: 15, name: "Modern Sofa Bed", price: 1499, image: sofa1, category: "Sofas" },
    
    // Storage
    { id: 4, name: "Scandinavian Bookshelf", price: 549, image: bookshelf1, category: "Storage" },
    { id: 16, name: "Walnut Wardrobe", price: 1299, image: wardrobe1, category: "Storage" },
    { id: 17, name: "TV Media Console", price: 699, image: tvStand1, category: "Storage" },
    { id: 18, name: "Storage Cabinet", price: 449, image: bookshelf1, category: "Storage" },
    
    // Lighting
    { id: 5, name: "Brass Desk Lamp", price: 179, image: lamp1, category: "Lighting" },
    { id: 19, name: "Tripod Floor Lamp", price: 299, image: floorLamp1, category: "Lighting" },
    { id: 20, name: "Pendant Light", price: 249, image: pendantLight1, category: "Lighting" },
    { id: 21, name: "Table Lamp Set", price: 199, image: lamp1, category: "Lighting" },
    
    // Office
    { id: 6, name: "Executive Office Chair", price: 599, image: officeChair1, category: "Office" },
    { id: 22, name: "Executive Desk", price: 899, image: officeDesk1, category: "Office" },
    { id: 23, name: "Office Bookcase", price: 549, image: bookcase1, category: "Office" },
    { id: 24, name: "Ergonomic Chair", price: 699, image: officeChair1, category: "Office" },
  ];

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Shop All Products</h1>
          <p className="text-muted-foreground text-lg">Discover our complete collection of premium furniture</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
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
      </div>

      <Footer />
    </div>
  );
};

export default Shop;
