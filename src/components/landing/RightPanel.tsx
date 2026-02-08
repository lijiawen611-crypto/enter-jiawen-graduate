import { useNavigate } from "react-router-dom";
import Navigation from "./Navigation";
import WorldMap from "./WorldMap";
import BookingDetails from "./BookingDetails";
import { Button } from "@/components/ui/button";

const RightPanel = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate("/product");
  };

  return (
    <div className="relative z-10 w-full h-full flex flex-col p-8 overflow-auto">
      {/* Top Section: Navigation */}
      <div className="flex items-start">
        <Navigation />
      </div>

      {/* Middle Section: Map and Title */}
      <div className="flex-1 flex flex-col items-end justify-center gap-4 py-8">
        <div className="flex flex-col items-end gap-2">
          <WorldMap />
          <h3 className="text-2xl text-white/90 font-light tracking-wide">
            Universe
          </h3>
        </div>
      </div>

      {/* Bottom Section: Booking Details and CTA */}
      <div className="space-y-6">
        <BookingDetails />

        {/* Description */}
        <p className="text-white/60 text-[10px] leading-relaxed max-w-[280px]">
          Atra offers unparalleled flexibility in pick up or drop off at five convenient locations. Whether you prefer cruising in the city or the countryside open roads, our rental outlets cater to your every need.
        </p>

        {/* Book Now Button */}
        <Button 
          className="bg-atra-neon text-black hover:bg-atra-neon/80 hover:shadow-[0_0_20px_hsl(142,90%,50%,0.6)] hover:scale-105 rounded-none px-8 py-2 text-xs font-semibold tracking-wider transition-all duration-300"
          onClick={handleBookNow}
        >
          BOOK NOW
        </Button>
      </div>
    </div>
  );
};

export default RightPanel;
