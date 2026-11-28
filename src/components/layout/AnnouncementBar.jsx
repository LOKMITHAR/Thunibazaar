import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  return (
    <div className="border-b-[1.5px] border-borderStrong bg-textPrimary px-4 py-2 text-bgPrimary">
      <div className="tb-container flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-[11px] font-medium tracking-wide sm:text-xs">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span>Custom Print Studio Live — Design Tees, Hoodies, Crop Tops &amp; Sweatshirts</span>
        </span>
        <span className="hidden text-bgPrimary/40 sm:inline">|</span>
        <span>Free Shipping across India on orders above ₹1,499</span>
        <Link
          to="/custom-design"
          className="font-mono text-[11px] font-semibold uppercase underline decoration-accent underline-offset-4 hover:text-accentSoft"
        >
          Launch Studio →
        </Link>
      </div>
    </div>
  );
}
