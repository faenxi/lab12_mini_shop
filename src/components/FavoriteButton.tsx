import { useFavoritesStore } from '../store/favoritesStore';

export function FavoriteButton({ productId }: { productId: number }) {
  const isFavorite = useFavoritesStore((s) => s.ids.includes(productId));
  const toggle = useFavoritesStore((s) => s.toggle);
  return (
    <button
      type="button"
      className={`btn btn-sm ${isFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
      aria-pressed={isFavorite}
      onClick={() => toggle(productId)}
    >
      {isFavorite ? '♥ В обраному' : '♡ В обране'}
    </button>
  );
}
