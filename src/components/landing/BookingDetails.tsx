const BookingDetails = () => {
  return (
    <div className="w-full space-y-4">
      {/* Date Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-[10px] text-white/50 tracking-wider">
            PICK UP DATE
          </p>
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-xs">Oct 10, 2023</span>
            <span className="text-xs text-white/50">09:00</span>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-white/50 tracking-wider">
            DROP OFF DATE
          </p>
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-xs">Oct 22, 2023</span>
            <span className="text-xs text-white/50">18:30</span>
          </div>
        </div>
      </div>

      {/* Location Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-[10px] text-white/50 tracking-wider">
            PICK UP LOCATION
          </p>
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-xs">LE HAVRE</span>
            <span className="text-xs text-white/50">7660</span>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-white/50 tracking-wider">
            DROP OFF LOCATION
          </p>
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-xs">CANNES</span>
            <span className="text-xs text-white/50">0640</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
