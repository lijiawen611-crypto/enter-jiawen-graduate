const Navigation = () => {
  // 3 rows x 3 columns layout
  const row1 = ["Locations", "Tours", "About Us"];
  const row2 = ["Services", "Blog", "Contact Us"];
  const row3 = ["Our Fleet", "FAQs", "Get a Quote"];

  const rows = [row1, row2, row3];

  return (
    <nav className="text-xs space-y-2">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="grid grid-cols-3 gap-6">
          {row.map((item) => (
            <a
              key={item}
              href="#"
              className="text-white/70 hover:text-white transition-colors whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
};

export default Navigation;
