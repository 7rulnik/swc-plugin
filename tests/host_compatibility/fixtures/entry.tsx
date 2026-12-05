import loadable from '@loadable/component';
import { createStore } from 'effector';
import type { ReactNode } from 'react';

export const $value = createStore<ReactNode>('compatible');
export const LazyView = loadable(() => import('./view'));
export function App() {
  return <LazyView>{$value.getState()}</LazyView>;
}
