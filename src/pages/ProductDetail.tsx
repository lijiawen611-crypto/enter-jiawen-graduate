import { useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Car, Shield, Fuel, Users, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const CAR_IMAGE_URL = "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100003302/15f31a9398211935494d83d639d5b056_5434.jpg";

const ProductDetail = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Fuel, label: "Electric", value: "100% Electric" },
    { icon: Users, label: "Seats", value: "5 Passengers" },
    { icon: Shield, label: "Safety", value: "5-Star Rating" },
    { icon: Car, label: "Type", value: "Luxury Sedan" },
  ];

  const includes = [
    "Unlimited Mileage",
    "Full Insurance Coverage",
    "24/7 Roadside Assistance",
    "Free Cancellation",
    "GPS Navigation",
    "Premium Sound System",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Back</span>
          </button>
          <h1 className="text-white text-lg font-light tracking-wide">
            Atra<sup className="text-[8px] ml-0.5">TM</sup>
          </h1>
          <div className="w-16" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Image Section */}
        <div className="relative h-[50vh] overflow-hidden">
          <img 
            src={CAR_IMAGE_URL} 
            alt="Luxury Electric Vehicle"
            className="w-full h-full object-cover"
            crossOrigin="anonymous"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-0 right-0 container mx-auto px-6">
            <span className="inline-block px-3 py-1 bg-atra-neon/20 text-atra-neon text-xs rounded-full mb-3">
              Premium Collection
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
              IM L7
            </h2>
            <p className="text-white/60 text-lg">Luxury Electric Sedan</p>
          </div>
        </div>

        {/* Details Section */}
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Left Column - Features */}
            <div className="md:col-span-2 space-y-8">
              {/* Quick Features */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {features.map((feature) => (
                  <div 
                    key={feature.label}
                    className="bg-white/5 border border-white/10 rounded-lg p-4 text-center"
                  >
                    <feature.icon className="w-6 h-6 text-atra-neon mx-auto mb-2" />
                    <p className="text-white/40 text-xs mb-1">{feature.label}</p>
                    <p className="text-white text-sm font-medium">{feature.value}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">About This Vehicle</h3>
                <p className="text-white/60 leading-relaxed">
                  Experience the future of luxury driving with the IM L7. This cutting-edge electric sedan combines 
                  breathtaking performance with uncompromising comfort. With its sleek aerodynamic design, 
                  state-of-the-art technology, and whisper-quiet electric powertrain, the IM L7 redefines 
                  what it means to drive in style.
                </p>
                <p className="text-white/60 leading-relaxed">
                  Whether you're navigating city streets or cruising on the open highway, this vehicle delivers 
                  an exceptional driving experience that will exceed your expectations.
                </p>
              </div>

              {/* What's Included */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">What's Included</h3>
                <div className="grid grid-cols-2 gap-3">
                  {includes.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-atra-neon" />
                      <span className="text-white/70 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="md:col-span-1">
              <div className="sticky top-24 bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
                <div className="text-center">
                  <p className="text-white/40 text-sm">Starting from</p>
                  <p className="text-3xl font-bold text-white">$299<span className="text-lg text-white/60">/day</span></p>
                </div>

                {/* Date Selection */}
                <div className="space-y-3">
                  <div className="bg-black/30 border border-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-atra-neon" />
                      <div>
                        <p className="text-white/40 text-[10px]">PICK UP</p>
                        <p className="text-white text-sm">Oct 10, 2023 - 09:00</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-black/30 border border-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-atra-neon" />
                      <div>
                        <p className="text-white/40 text-[10px]">DROP OFF</p>
                        <p className="text-white text-sm">Oct 22, 2023 - 18:30</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-black/30 border border-white/10 rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-atra-neon" />
                    <div>
                      <p className="text-white/40 text-[10px]">LOCATION</p>
                      <p className="text-white text-sm">New York City</p>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-white/60">Total (12 days)</span>
                    <span className="text-2xl font-bold text-white">$3,588</span>
                  </div>
                </div>

                {/* CTA */}
                <Button 
                  className="w-full bg-atra-neon hover:bg-atra-neon/90 text-black font-semibold py-6 rounded-lg"
                >
                  Reserve Now
                </Button>

                <p className="text-center text-white/40 text-xs">
                  Free cancellation up to 24 hours before pickup
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
