import { createStore } from 'effector';

export function CounterA() {
  const $value = createStore(1);
  return <div>{$value.getState()}</div>;
}

export function CounterB() {
  const $value = createStore(2);
  return <div>{$value.getState()}</div>;
}
