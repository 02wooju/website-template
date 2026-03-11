import { Calendar } from "lucide-react";

const BOOKING_URL = "#";

const FloatingBookButton = () => {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-accent text-accent-foreground w-14 h-14 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      aria-label="Book Now"
    >
      <Calendar size={20} />
    </a>
  );
};

export default FloatingBookButton;
