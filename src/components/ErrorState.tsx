interface Props {
  message: string;
  onRetry: () => void;
}

// Помилка + кнопка "Спробувати ще раз"
export function ErrorState({ message, onRetry }: Props) {
  return (
    <div className="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
      <span>{message}</span>
      <button type="button" className="btn btn-outline-danger btn-sm" onClick={onRetry}>
        Спробувати ще раз
      </button>
    </div>
  );
}
