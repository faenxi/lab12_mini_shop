export function LoadingState({ text = 'Завантаження...' }: { text?: string }) {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border" aria-hidden="true" />
      <p className="mt-2 mb-0">{text}</p>
    </div>
  );
}
