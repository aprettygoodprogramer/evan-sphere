import { lazy, Suspense } from "react";
import type { BallSceneProps } from "./BallScene";

// three.js is most of the bundle, so it loads after the page is readable
const BallScene = lazy(() => import("./BallScene"));

interface BallProps extends BallSceneProps {
  className?: string;
}

// Decorative to assistive tech: anything its points link to is also a normal
// link on the page
export default function Ball({ className = "", ...scene }: BallProps) {
  return (
    <div className={`ball ${className}`} aria-hidden="true">
      <Suspense fallback={null}>
        <BallScene {...scene} />
      </Suspense>
    </div>
  );
}
