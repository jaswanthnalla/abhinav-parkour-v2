import { useEffect, useRef } from "react";

export default function CursorFollower() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let x = 0, y = 0, tx = 0, ty = 0;
    const speed = 0.2;
    const el = ref.current!;
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * speed;
      y += (ty - y) * speed;
      el.style.transform = `translate(${x - 9}px, ${y - 9}px)`;
      requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    loop();
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor-follower" />;
}
