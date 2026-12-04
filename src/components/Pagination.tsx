interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;
  return (
    <nav className="d-flex justify-content-center align-items-center gap-3 mt-4" aria-label="Сторінки">
      <button
        type="button"
        className="btn btn-outline-primary"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Назад
      </button>
      <span>
        Сторінка {page} з {totalPages}
      </span>
      <button
        type="button"
        className="btn btn-outline-primary"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Далі →
      </button>
    </nav>
  );
}
