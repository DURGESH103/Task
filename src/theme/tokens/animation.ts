import { Easing } from 'react-native-reanimated';

export const animation = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    standard: Easing.bezier(0.22, 1, 0.36, 1),
    emphasized: Easing.bezier(0.4, 0, 0.2, 1),
    decelerate: Easing.bezier(0, 0, 0.2, 1),
    accelerate: Easing.bezier(0.4, 0, 1, 1),
  },
  spring: {
    default: {
      damping: 15,
      stiffness: 300,
      mass: 1,
    },
    bouncy: {
      damping: 10,
      stiffness: 200,
      mass: 1,
    },
    stiff: {
      damping: 20,
      stiffness: 400,
      mass: 1,
    },
  },
  scale: {
    press: 0.97,
    active: 0.95,
    hover: 1.02,
  },
} as const;

export type Animation = typeof animation;
