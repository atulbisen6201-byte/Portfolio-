/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import "framer-motion";

declare module "framer-motion" {
  export interface MotionProps {
    ref?: React.Ref<any>;
    className?: string;
    children?: React.ReactNode;
    initial?: any;
    animate?: any;
    exit?: any;
    transition?: any;
    variants?: any;
    whileHover?: any;
    whileTap?: any;
    whileInView?: any;
    whileFocus?: any;
    whileDrag?: any;
    viewport?: any;
    layout?: any;
    layoutId?: string;
    style?: any;
    onClick?: any;
    type?: any;
    disabled?: any;
    href?: any;
    target?: any;
    rel?: any;
    download?: any;
    id?: string;
    role?: string;
    tabIndex?: number;
    "aria-label"?: string;
  }
}

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicAttributes {
        initial?: any;
        animate?: any;
        exit?: any;
        transition?: any;
        variants?: any;
        whileHover?: any;
        whileTap?: any;
        whileInView?: any;
        viewport?: any;
        layoutId?: string;
      }
    }
  }
  namespace JSX {
    interface IntrinsicAttributes {
      initial?: any;
      animate?: any;
      exit?: any;
      transition?: any;
      variants?: any;
      whileHover?: any;
      whileTap?: any;
      whileInView?: any;
      viewport?: any;
      layoutId?: string;
    }
  }
}
