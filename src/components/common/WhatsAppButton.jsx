import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/currency';

export default function WhatsAppButton({
  message = '',
  label = 'Chat on WhatsApp',
  variant = 'primary',
  className = '',
}) {
  const variantClasses =
    variant === 'accent'
      ? 'tb-btn-accent'
      : variant === 'secondary'
      ? 'tb-btn-secondary'
      : 'tb-btn-primary';

  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
