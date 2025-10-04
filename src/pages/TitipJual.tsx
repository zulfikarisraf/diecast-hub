import { useState } from "react";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Camera, DollarSign, Shield, Clock, CheckCircle } from "lucide-react";
import consignmentHero from "@/assets/consignment-hero.jpg";

const TitipJual = () => {
  const [formData, setFormData] = useState({
    itemName: "",
    brand: "",
    scale: "",
    condition: "",
    description: "",
    expectedPrice: "",
    contactInfo: "",
  });

  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      // In a real app, you would upload these to a server
      const imageUrls = Array.from(files).map(file => URL.createObjectURL(file));
      setUploadedImages(prev => [...prev, ...imageUrls]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData, uploadedImages);
    // Handle form submission here
  };

  const benefits = [
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Komisi Transparan",
      description: "Hanya 10% komisi dari harga jual, tidak ada biaya tersembunyi"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Pembayaran Aman",
      description: "Sistem pembayaran terjamin dengan escrow protection"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Proses Cepat",
      description: "Item akan diposting dalam 24 jam setelah verifikasi"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Quality Check",
      description: "Tim ahli akan memverifikasi kondisi dan keaslian item"
    }
  ];

  return (
    <div>
      <Hero
        title="Titipkan Diecast Anda dengan Mudah"
        subtitle="Sistem komisi transparan, pembayaran aman, dan jaringan pembeli yang luas"
        backgroundImage={consignmentHero}
        primaryAction={{
          text: "Mulai Titip Jual",
          onClick: () => document.getElementById('consignment-form')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Benefits Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Mengapa Pilih Nusadiecast?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-primary">
                    {benefit.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Consignment Form */}
        <div id="consignment-form" className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Form Titip Jual</CardTitle>
              <p className="text-muted-foreground">
                Lengkapi informasi di bawah ini untuk mulai menitipkan diecast Anda
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Image Upload */}
                <div>
                  <Label className="text-base font-semibold">Foto Produk *</Label>
                  <p className="text-sm text-muted-foreground mb-4">
                    Upload minimal 3 foto (depan, belakang, samping). Maksimal 10 foto.
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative">
                        <img 
                          src={image} 
                          alt={`Upload ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                          onClick={() => setUploadedImages(prev => prev.filter((_, i) => i !== index))}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                    
                    {uploadedImages.length < 10 && (
                      <label className="border-2 border-dashed border-muted-foreground/25 rounded-lg h-24 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-smooth">
                        <Upload className="h-6 w-6 text-muted-foreground mb-1" />
                        <span className="text-xs text-muted-foreground">Upload</span>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Item Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="itemName">Nama Item *</Label>
                    <Input
                      id="itemName"
                      placeholder="Contoh: Ferrari 488 GTB"
                      value={formData.itemName}
                      onChange={(e) => handleInputChange('itemName', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="brand">Merek *</Label>
                    <Input
                      id="brand"
                      placeholder="Contoh: Hot Wheels, Tomica"
                      value={formData.brand}
                      onChange={(e) => handleInputChange('brand', e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="scale">Skala *</Label>
                    <Input
                      id="scale"
                      placeholder="Contoh: 1:64, 1:43"
                      value={formData.scale}
                      onChange={(e) => handleInputChange('scale', e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="condition">Kondisi *</Label>
                    <Input
                      id="condition"
                      placeholder="Contoh: Mint, Good, Fair"
                      value={formData.condition}
                      onChange={(e) => handleInputChange('condition', e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <Label htmlFor="description">Deskripsi Detail</Label>
                  <Textarea
                    id="description"
                    placeholder="Ceritakan kondisi detail, keunikan, atau hal khusus dari item ini..."
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={4}
                  />
                </div>

                {/* Expected Price */}
                <div>
                  <Label htmlFor="expectedPrice">Harga yang Diharapkan (IDR) *</Label>
                  <Input
                    id="expectedPrice"
                    type="number"
                    placeholder="Contoh: 150000"
                    value={formData.expectedPrice}
                    onChange={(e) => handleInputChange('expectedPrice', e.target.value)}
                    required
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Harga akan ditinjau oleh tim kami dan mungkin disesuaikan dengan kondisi pasar
                  </p>
                </div>

                {/* Contact Info */}
                <div>
                  <Label htmlFor="contactInfo">Informasi Kontak *</Label>
                  <Input
                    id="contactInfo"
                    placeholder="WhatsApp / Email untuk komunikasi"
                    value={formData.contactInfo}
                    onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                    required
                  />
                </div>

                {/* Terms */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Syarat & Ketentuan:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Komisi 10% dari harga jual final</li>
                    <li>• Item akan diverifikasi dalam 1-2 hari kerja</li>
                    <li>• Pembayaran dilakukan setelah item terjual (maks 7 hari)</li>
                    <li>• Item yang tidak terjual dalam 3 bulan akan dikembalikan</li>
                  </ul>
                </div>

                {/* Submit Button */}
                <Button type="submit" size="lg" className="w-full">
                  <Camera className="h-5 w-5 mr-2" />
                  Submit Item untuk Ditinjau
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Success Stories */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">Bergabung dengan 500+ Penjual Sukses</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Ribuan item telah berhasil dijual dengan sistem titip jual kami. Mulai hasilkan uang dari koleksi Anda hari ini.
          </p>
          <div className="flex justify-center space-x-8 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">2,500+</div>
              <div className="text-sm text-muted-foreground">Item Terjual</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Rating Kepuasan</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">24 Jam</div>
              <div className="text-sm text-muted-foreground">Proses Verifikasi</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitipJual;