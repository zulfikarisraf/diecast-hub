import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  scale: string;
  price: number;
  image: string;
  isAuction?: boolean;
  currentBid?: number;
  timeLeft?: string;
}

const ProductCard = ({ 
  id, 
  name, 
  brand, 
  scale, 
  price, 
  image, 
  isAuction = false,
  currentBid,
  timeLeft 
}: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(amount);
  };

  return (
    <Card className="card-shadow transition-smooth hover:card-shadow-hover group">
      <CardContent className="p-0">
        {/* Image */}
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={image}
            alt={name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
          />
          <Button
            variant="ghost"
            size="sm"
            className={`absolute top-2 right-2 p-2 ${
              isLiked ? "text-primary" : "text-white"
            } hover:text-primary bg-black/20 hover:bg-white/90`}
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
          </Button>
          
          {/* Auction Timer */}
          {isAuction && timeLeft && (
            <Badge className="absolute top-2 left-2 bg-primary">
              {timeLeft}
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Brand and Scale */}
          <div className="flex justify-between items-center mb-2">
            <Badge variant="secondary" className="text-xs">
              {brand}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {scale}
            </Badge>
          </div>

          {/* Name */}
          <h3 className="font-semibold text-lg mb-3 line-clamp-2 leading-tight">
            {name}
          </h3>

          {/* Price */}
          <div className="mb-4">
            {isAuction && currentBid ? (
              <div>
                <p className="text-sm text-muted-foreground">Penawaran Tertinggi</p>
                <p className="text-lg font-bold text-primary">{formatPrice(currentBid)}</p>
              </div>
            ) : (
              <p className="text-lg font-bold text-primary">{formatPrice(price)}</p>
            )}
          </div>

          {/* Action Button */}
          <Button 
            className="w-full"
            onClick={() => console.log(`${isAuction ? 'Bid' : 'Add to cart'}: ${id}`)}
          >
            {isAuction ? (
              <>Bid Sekarang</>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Tambah ke Keranjang
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;