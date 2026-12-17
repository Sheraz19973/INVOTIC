// Tiny stand-in for the 'motion' library: same props the site uses, done with CSS.
// The real library was ~40% of the site's JavaScript and kept buttons dead for
// seconds on slow phones. These animations start from CSS, so they play on first
// paint without waiting for JavaScript. Keyframes and classes live in index.css.
//  - initial + animate         -> plays once when the element appears (.m-in)
//  - initial + whileInView     -> plays when scrolled into view ([data-rv]; the
//                                 small script in index.html sets data-in)
//  - animate with arrays + repeat: Infinity -> gentle loop (.m-loop)
//  - whileHover / whileTap     -> CSS :hover / :active (.m-h / .m-t)
import { createElement, Fragment, type CSSProperties, type ReactNode } from 'react';

type Num = number | string;
interface Values {
  x?: Num | Num[];
  y?: Num | Num[];
  scale?: number | number[];
  opacity?: number | number[];
  boxShadow?: string;
  borderColor?: string;
}
interface Transition {
  duration?: number;
  delay?: number;
  repeat?: number;
  type?: string;
  ease?: unknown;
  damping?: number;
  stiffness?: number;
}
type MotionProps = {
  initial?: Values | false;
  animate?: Values;
  exit?: Values;
  whileInView?: Values;
  whileHover?: Values;
  whileTap?: Values;
  viewport?: unknown;
  transition?: Transition;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
};

const len = (v: Num) => (typeof v === 'number' ? `${v}px` : v);
const first = <T,>(v: T | T[]) => (Array.isArray(v) ? v[0] : v);

function build(props: MotionProps) {
  const { initial, animate, exit, whileInView, whileHover, whileTap, viewport, transition = {}, className, style, ...rest } = props;
  void exit;
  void viewport;
  const cls: string[] = className ? [className] : [];
  const vars: Record<string, string> = {};
  const extra: Record<string, string> = {};
  const dur = transition.type === 'spring' ? 0.35 : transition.duration;

  const loop = transition.repeat === Infinity && animate && Object.values(animate).some(Array.isArray);
  if (loop && animate) {
    cls.push('m-loop');
    if (dur) vars['--l-d'] = `${dur}s`;
    if (transition.delay) vars['--l-delay'] = `${transition.delay}s`;
    if (Array.isArray(animate.y)) { vars['--l-y0'] = len(animate.y[0]); vars['--l-y1'] = len(animate.y[1]); }
    if (Array.isArray(animate.scale)) { vars['--l-s0'] = String(animate.scale[0]); vars['--l-s1'] = String(animate.scale[1]); }
    if (Array.isArray(animate.opacity)) {
      cls.push('m-loop-o');
      vars['--l-o0'] = String(animate.opacity[0]);
      vars['--l-o1'] = String(animate.opacity[1]);
    }
  } else if (initial && (whileInView || animate)) {
    if (initial.x !== undefined) vars['--m-x'] = len(first(initial.x));
    if (initial.y !== undefined) vars['--m-y'] = len(first(initial.y));
    if (initial.scale !== undefined) vars['--m-s'] = String(first(initial.scale));
    if (initial.opacity !== undefined) vars['--m-o'] = String(first(initial.opacity));
    if (dur) vars['--m-d'] = `${dur}s`;
    if (transition.delay) vars['--m-delay'] = `${transition.delay}s`;
    if (whileInView) extra['data-rv'] = '';
    else cls.push('m-in');
  }

  if (whileHover) {
    cls.push('m-h');
    if (whileHover.scale !== undefined) vars['--h-s'] = String(whileHover.scale);
    if (whileHover.y !== undefined) vars['--h-y'] = len(first(whileHover.y));
    if (whileHover.boxShadow) { cls.push('m-hsh'); vars['--h-sh'] = whileHover.boxShadow; }
    if (whileHover.borderColor) { cls.push('m-hbc'); vars['--h-bc'] = whileHover.borderColor; }
  }
  if (whileTap) {
    cls.push('m-t');
    if (whileTap.scale !== undefined) vars['--t-s'] = String(whileTap.scale);
  }

  return {
    ...rest,
    ...extra,
    className: cls.join(' ') || undefined,
    style: Object.keys(vars).length ? ({ ...vars, ...style } as CSSProperties) : style,
  };
}

const make = (tag: string) => {
  const C = (props: MotionProps) => createElement(tag, build(props), props.children as ReactNode);
  C.displayName = `motion.${tag}`;
  return C;
};

export const motion = {
  div: make('div'),
  a: make('a'),
  h2: make('h2'),
  p: make('p'),
  span: make('span'),
  section: make('section'),
};

/** Exit animations are skipped: children simply mount and unmount. */
export function AnimatePresence({ children }: { children?: ReactNode; mode?: string }) {
  return createElement(Fragment, null, children);
}
