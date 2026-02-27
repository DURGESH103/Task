import { Easing } from 'react-native-reanimated';

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

export const SPRING_CONFIG = {
  damping: 15,
  stiffness: 300,
  mass: 1,
};

export const TIMING_CONFIG = {
  duration: ANIMATION_DURATION.normal,
  easing: Easing.bezier(0.22, 1, 0.36, 1),
};

export const SCALE_PRESS = 0.97;
export const SCALE_ACTIVE = 0.95;
