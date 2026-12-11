export default function EmptyState({ message = 'Nothing here yet', icon: Icon }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-slate-400">
      {Icon && <Icon size={40} />}
      <p className="mt-3 text-sm">{message}</p>
    </div>
  );
}