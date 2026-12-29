// Dimuat async oleh MotionProvider agar tidak masuk bundle awal.
// domAnimation sudah cukup: animate, whileInView, whileHover, whileTap, exit.
import { domAnimation } from "motion/react";

export default domAnimation;
