import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState title="Сторінку не знайдено">
      <Link to="/" className="btn btn-primary">
        На головну
      </Link>
    </EmptyState>
  );
}
