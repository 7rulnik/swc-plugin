import { createEvent, createStore } from 'effector';
import { createCounter } from './factory.js';

export const increment = createEvent();
export const $count = createStore(0).on(increment, (value) => value + 1);
export const $first = createCounter(1);
export const $second = createCounter(2);
