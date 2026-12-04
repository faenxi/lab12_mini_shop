import type { ReactNode } from 'react';

interface Props {
  title: string;
  children?: ReactNode;
}

export function EmptyState({ title, children }: Props) {
  return (
    <div className="text-center text-body-secondary py-5">
      <h2 className="h5">{title}</h2>
      {children}
    </div>
  );
}
