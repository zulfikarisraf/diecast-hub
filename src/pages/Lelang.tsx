import { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Gavel } from "lucide-react";
import auctionHero from "@/assets/auction-hero.jpg";
import ferrariDiecast from "@/assets/ferrari-diecast.jpg";
import lamborghiniDiecast from "@/assets/lamborghini-diecast.jpg";

const Lelang = () => {
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: string }>({});

  // Sample auction data
  const auctionItems = [
    {
      id: "auction-1",
      name: "Ferrari 250 GTO Rare Edition",
      brand: "Ferrari",
      scale: "1:18",
      price: 500000,
      currentBid: 1250000,
      image: ferrariDiecast,
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      bidders: 15,
    },
    {
      id: "auction-2",
      name: "Lamborghini Miura P400 Limited",
      brand: "Lamborghini", 
      scale: "1:18",
      price: 450000,
      currentBid: 975000,
      image: lamborghiniDiecast,
      endTime: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours from now
      bidders: 8,
    },
  ];

  // Calculate time remaining for each auction
  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeLeft: { [key: string]: string } = {};
      
      auctionItems.forEach(item => {
        const now = new Date().getTime();
        const distance = item.endTime.getTime() - now;
        
        if (distance > 0) {
          const hours = Math.floor(distance / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);
          
          newTimeLeft[item.id] = `${hours}j ${minutes}m ${seconds}d`;
        } else {
          newTimeLeft[item.id] = "Berakhir";
        }
      });
      
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <Hero
        title="Ikuti Lelang Diecast Premium"
        subtitle="Dapatkan koleksi langka dengan sistem lelang yang fair dan transparan"
        backgroundImage={auctionHero}
        primaryAction={{
          text: "Registrasi Lelang",
          onClick: () => console.log("Register for auction")
        }}
        secondaryAction={{
          text: "Login dengan Google",
          onClick: () => console.log("Login with Google")
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* How it works */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Cara Kerja Lelang</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">1. Registrasi</h3>
              <p className="text-muted-foreground">Daftar atau login dengan Google untuk mulai berpartisipasi</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Gavel className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">2. Bid</h3>
              <p className="text-muted-foreground">Tempatkan penawaran Anda sebelum waktu lelang berakhir</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">3. Menang</h3>
              <p className="text-muted-foreground">Penawar tertinggi akan memenangkan item lelang</p>
            </div>
          </div>
        </div>

        {/* Live Auctions */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Lelang Sedang Berlangsung</h2>
            <Badge variant="destructive" className="animate-pulse">
              LIVE
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {auctionItems.map(item => (
              <div key={item.id} className="bg-card rounded-lg card-shadow p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Image */}
                  <div className="lg:w-1/2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>

                  {/* Details */}
                  <div className="lg:w-1/2 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <Badge variant="secondary" className="mb-2">
                            {item.brand}
                          </Badge>
                          <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                          <p className="text-muted-foreground">Skala: {item.scale}</p>
                        </div>
                        <Badge className="bg-primary text-white">
                          {timeLeft[item.id] || "Loading..."}
                        </Badge>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Harga Awal</p>
                          <p className="text-lg font-semibold line-through text-muted-foreground">
                            {new Intl.NumberFormat('id-ID', {
                              style: 'currency',
                              currency: 'IDR'
                            }).format(item.price)}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-muted-foreground">Penawaran Tertinggi</p>
                          <p className="text-2xl font-bold text-primary">
                            {new Intl.NumberFormat('id-ID', {
                              style: 'currency',
                              currency: 'IDR'
                            }).format(item.currentBid)}
                          </p>
                        </div>

                        <div className="flex items-center text-sm text-muted-foreground">
                          <Users className="h-4 w-4 mr-2" />
                          {item.bidders} penawar
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <Button size="lg" className="w-full">
                        <Gavel className="h-5 w-5 mr-2" />
                        Bid Sekarang
                      </Button>
                      <Button variant="outline" size="lg" className="w-full">
                        Lihat Detail
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-primary/5 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Tidak Mau Ketinggalan?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Registrasi sekarang untuk mendapatkan notifikasi lelang terbaru dan akses ke koleksi diecast eksklusif.
          </p>
          <Button size="lg">
            Registrasi Sekarang
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Lelang;