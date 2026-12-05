import type { ReactNode } from 'react';

export default function View({ children }: { children?: ReactNode }) {
  return <div>{children}</div>;
}
