import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Gavel, Upload, TrendingUp, Users, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroDiecast from "@/assets/hero-diecast.jpg";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: "Marketplace",
      description: "Jual beli diecast dari berbagai merek ternama dengan sistem pembayaran yang aman",
      action: "Jelajahi Produk",
      onClick: () => navigate("/marketplace"),
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: <Gavel className="h-8 w-8" />,
      title: "Lelang Premium", 
      description: "Ikuti lelang untuk mendapatkan koleksi langka dengan harga terbaik",
      action: "Lihat Lelang",
      onClick: () => navigate("/lelang"),
      color: "bg-red-500/10 text-red-600"
    },
    {
      icon: <Upload className="h-8 w-8" />,
      title: "Titip Jual",
      description: "Titipkan koleksi Anda dengan komisi transparan dan pembayaran aman",
      action: "Mulai Titip Jual", 
      onClick: () => navigate("/titip-jual"),
      color: "bg-green-500/10 text-green-600"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Koleksi Diecast" },
    { number: "5,000+", label: "Member Aktif" },
    { number: "15,000+", label: "Transaksi Sukses" },
    { number: "98%", label: "Rating Kepuasan" }
  ];

  return (
    <div>
      <Hero
        title="Nusadiecast"
        subtitle="Pusat diecast terlengkap di Tangerang. Jual, beli, dan lelang koleksi diecast premium dengan mudah dan aman."
        backgroundImage={heroDiecast}
        primaryAction={{
          text: "Mulai Berbelanja",
          onClick: () => navigate("/marketplace")
        }}
        secondaryAction={{
          text: "Lihat Lelang Live", 
          onClick: () => navigate("/lelang")
        }}
      />

      {/* Stats Section */}
      <div className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Layanan Unggulan Kami</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nikmati pengalaman terbaik dalam jual beli diecast dengan berbagai layanan premium
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-shadow transition-smooth hover:card-shadow-hover group cursor-pointer" onClick={feature.onClick}>
                <CardHeader className="text-center">
                  <div className={`rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 ${feature.color} group-hover:scale-110 transition-smooth`}>
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-6">
                    {feature.description}
                  </p>
                  <Button className="w-full">
                    {feature.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Mengapa Pilih Nusadiecast?</h2>
            <p className="text-xl text-muted-foreground">
              Kepercayaan ribuan kolektor diecast di Indonesia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Kualitas Terjamin</h3>
              <p className="text-muted-foreground">Semua produk telah melalui quality control ketat untuk memastikan keaslian dan kondisi terbaik</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Komunitas Solid</h3>
              <p className="text-muted-foreground">Bergabung dengan komunitas kolektor diecast terbesar di Tangerang dan sekitarnya</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Harga Kompetitif</h3>
              <p className="text-muted-foreground">Dapatkan harga terbaik baik untuk pembelian maupun penjualan koleksi Anda</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Siap Memulai Journey Diecast Anda?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Bergabunglah dengan ribuan kolektor lainnya dan temukan koleksi impian Anda hari ini
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate("/marketplace")}>
              Mulai Berbelanja
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate("/titip-jual")}>
              Jual Koleksi Saya
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
