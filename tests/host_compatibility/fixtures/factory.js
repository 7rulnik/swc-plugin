import { createStore } from 'effector';

export function createCounter(initial) {
  return createStore(initial);
}
