import { Link } from 'react-router-dom';

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="tb-card flex flex-col items-center justify-center px-6 py-14 text-center">
      {Icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-[1.5px] border-borderStrong bg-bgSecondary">
          <Icon className="h-6 w-6 text-textPrimary" />
        </div>
      )}
      <h3 className="font-display text-xl font-bold text-textPrimary">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-textSecondary">{description}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="tb-btn-primary mt-6">
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button type="button" onClick={onAction} className="tb-btn-primary mt-6">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
