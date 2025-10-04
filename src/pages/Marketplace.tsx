import { useState } from "react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import marketplaceHero from "@/assets/marketplace-hero.jpg";
import ferrariDiecast from "@/assets/ferrari-diecast.jpg";
import lamborghiniDiecast from "@/assets/lamborghini-diecast.jpg";
import bmwDiecast from "@/assets/bmw-diecast.jpg";
import mercedesDiecast from "@/assets/mercedes-diecast.jpg";

const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedScale, setSelectedScale] = useState("");

  // Sample products data
  const products = [
    {
      id: "1",
      name: "Ferrari 488 GTB Sport Car",
      brand: "Ferrari",
      scale: "1:64",
      price: 145000,
      image: ferrariDiecast,
    },
    {
      id: "2", 
      name: "Lamborghini Aventador LP700-4",
      brand: "Lamborghini",
      scale: "1:64",
      price: 175000,
      image: lamborghiniDiecast,
    },
    {
      id: "3",
      name: "BMW M3 Competition",
      brand: "BMW", 
      scale: "1:64",
      price: 125000,
      image: bmwDiecast,
    },
    {
      id: "4",
      name: "Mercedes-AMG GT 63 S",
      brand: "Mercedes-Benz",
      scale: "1:64", 
      price: 155000,
      image: mercedesDiecast,
    },
    {
      id: "5",
      name: "Ferrari F40 Classic",
      brand: "Ferrari",
      scale: "1:43",
      price: 285000,
      image: ferrariDiecast,
    },
    {
      id: "6",
      name: "Lamborghini Huracan EVO",
      brand: "Lamborghini", 
      scale: "1:43",
      price: 265000,
      image: lamborghiniDiecast,
    },
  ];

  const brands = ["Ferrari", "Lamborghini", "BMW", "Mercedes-Benz"];
  const scales = ["1:64", "1:43", "1:24", "1:18"];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase()); 
    const matchesBrand = !selectedBrand || selectedBrand === "all" || product.brand === selectedBrand;
    const matchesScale = !selectedScale || selectedScale === "all" || product.scale === selectedScale;
    
    return matchesSearch && matchesBrand && matchesScale;
  });

  return (
    <div>
      <Hero
        title="Temukan Koleksi Diecast Terbaik"
        subtitle="Jelajahi ribuan produk pilihan dari berbagai merek ternama dunia"
        backgroundImage={marketplaceHero}
        primaryAction={{
          text: "Lihat Semua Produk",
          onClick: () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-muted/50 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filter & Pencarian
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Brand Filter */}
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih Merek" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Merek</SelectItem>
                {brands.map(brand => (
                  <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Scale Filter */}
            <Select value={selectedScale} onValueChange={setSelectedScale}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih Skala" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Skala</SelectItem>
                {scales.map(scale => (
                  <SelectItem key={scale} value={scale}>{scale}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery("");
                setSelectedBrand("all");
                setSelectedScale("all");
              }}
            >
              Reset Filter
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div id="products">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              Produk Tersedia ({filteredProducts.length})
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                Tidak ada produk yang sesuai dengan filter Anda
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedBrand("all");
                  setSelectedScale("all");
                }}
              >
                Reset Filter
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;