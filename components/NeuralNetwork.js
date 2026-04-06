import { useEffect, useRef } from 'react';

/**
 * 3D Neural Network Canvas
 * - Layered nodes with simulated depth (z-axis → size, opacity, blur)
 * - Glowing synaptic connections
 * - Energy pulses traveling along connections
 * - Mouse-reactive: nodes gravitate toward cursor
 */
export default function NeuralNetwork() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    let w, h, raf, t = 0;
    let mx = -9999, my = -9999;

    const COLORS = [
      [196, 181, 253], // violet
      [103, 232, 249], // cyan
      [110, 231, 183], // emerald
      [252, 211, 77],  // amber
      [253, 164, 175], // rose
    ];

    // Generate nodes with 3D positions
    const NODE_COUNT = 65;
    const nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const z = Math.random(); // 0 = far, 1 = near
      const col = COLORS[i % COLORS.length];
      nodes.push({
        bx: Math.random(),        // base x (0-1 ratio)
        by: Math.random(),        // base y (0-1 ratio)
        z,
        ox: 0, oy: 0,            // offset from mouse
        vx: (Math.random() - 0.5) * 0.00015,
        vy: (Math.random() - 0.5) * 0.00015,
        phase: Math.random() * Math.PI * 2,
        r: col[0], g: col[1], b: col[2],
        pulseSpeed: 1.5 + Math.random() * 2,
      });
    }

    // Build connections — connect relatively close nodes
    const connections = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].bx - nodes[j].bx;
        const dy = nodes[i].by - nodes[j].by;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 0.18) {
          connections.push({ from: i, to: j, pulseT: Math.random() });
        }
      }
    }

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = c.offsetWidth;
      h = c.offsetHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      t += 0.004;
      ctx.clearRect(0, 0, w, h);

      // Background radial gradient
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.4, 0, w * 0.5, h * 0.4, w * 0.8);
      bg.addColorStop(0, 'rgba(196,181,253,0.025)');
      bg.addColorStop(0.5, 'rgba(103,232,249,0.008)');
      bg.addColorStop(1, 'transparent');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Update nodes
      nodes.forEach(n => {
        // Drift
        n.bx += n.vx;
        n.by += n.vy;
        // Bounce off edges
        if (n.bx < 0.02 || n.bx > 0.98) n.vx *= -1;
        if (n.by < 0.02 || n.by > 0.98) n.vy *= -1;
        // Breathing float
        n.bx += Math.sin(t * 0.5 + n.phase) * 0.00008;
        n.by += Math.cos(t * 0.4 + n.phase * 1.3) * 0.00008;

        // Mouse attraction — strong pull toward cursor
        const px = n.bx * w;
        const py = n.by * h;
        const ddx = mx - px;
        const ddy = my - py;
        const dist = Math.sqrt(ddx * ddx + ddy * ddy);
        const radius = 400; // large influence radius
        const influence = Math.max(0, 1 - dist / radius);
        const strength = influence * influence * (0.3 + n.z * 0.5); // quadratic falloff, stronger for near nodes
        const targetOx = ddx * strength;
        const targetOy = ddy * strength;
        n.ox += (targetOx - n.ox) * 0.08; // smooth follow speed
        n.oy += (targetOy - n.oy) * 0.08;
      });

      // Sort by z for depth rendering (far first)
      const sorted = nodes.map((n, i) => ({ ...n, idx: i })).sort((a, b) => a.z - b.z);

      // Draw connections
      connections.forEach(conn => {
        const a = nodes[conn.from];
        const b = nodes[conn.to];
        const ax = a.bx * w + a.ox, ay = a.by * h + a.oy;
        const bx = b.bx * w + b.ox, by = b.by * h + b.oy;
        const avgZ = (a.z + b.z) / 2;

        // Brighten connections near cursor
        const midx = (ax + bx) / 2, midy = (ay + by) / 2;
        const dMouse = Math.sqrt((mx - midx) ** 2 + (my - midy) ** 2);
        const mouseBoost = Math.max(0, 1 - dMouse / 350) * 0.2;
        const alpha = avgZ * 0.12 + 0.02 + mouseBoost;

        // Connection line
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = `rgba(196,181,253,${alpha})`;
        ctx.lineWidth = 0.5 + avgZ * 0.5;
        ctx.stroke();

        // Energy pulse along connection
        conn.pulseT = (conn.pulseT + 0.003 + avgZ * 0.002) % 1;
        const pp = conn.pulseT;
        const ppx = ax + (bx - ax) * pp;
        const ppy = ay + (by - ay) * pp;
        const pulseR = 1.5 + avgZ * 2;
        const pulseAlpha = Math.sin(pp * Math.PI) * (0.3 + avgZ * 0.4);

        if (pulseAlpha > 0.05) {
          const pg = ctx.createRadialGradient(ppx, ppy, 0, ppx, ppy, pulseR * 3);
          pg.addColorStop(0, `rgba(196,181,253,${pulseAlpha})`);
          pg.addColorStop(1, `rgba(196,181,253,0)`);
          ctx.fillStyle = pg;
          ctx.fillRect(ppx - pulseR * 3, ppy - pulseR * 3, pulseR * 6, pulseR * 6);

          ctx.beginPath();
          ctx.arc(ppx, ppy, pulseR, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${pulseAlpha * 0.6})`;
          ctx.fill();
        }
      });

      // Draw nodes (sorted by depth)
      sorted.forEach(n => {
        const px = n.bx * w + n.ox;
        const py = n.by * h + n.oy;
        const z = n.z;

        // Size scales with z (near = bigger)
        const baseR = 1 + z * 3.5;
        const pulse = Math.sin(t * n.pulseSpeed + n.phase) * 0.3 + 0.7;
        const r = baseR * pulse;

        // Outer glow
        const glowR = r * 6;
        const glow = ctx.createRadialGradient(px, py, 0, px, py, glowR);
        glow.addColorStop(0, `rgba(${n.r},${n.g},${n.b},${0.15 * z * pulse})`);
        glow.addColorStop(0.4, `rgba(${n.r},${n.g},${n.b},${0.04 * z})`);
        glow.addColorStop(1, `rgba(${n.r},${n.g},${n.b},0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(px - glowR, py - glowR, glowR * 2, glowR * 2);

        // Core
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.r},${n.g},${n.b},${0.6 + z * 0.4})`;
        ctx.fill();

        // White center highlight
        if (z > 0.5) {
          ctx.beginPath();
          ctx.arc(px, py, r * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${0.3 * z * pulse})`;
          ctx.fill();
        }
      });

      // Mouse proximity glow
      if (mx > 0 && my > 0) {
        const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 350);
        mg.addColorStop(0, 'rgba(196,181,253,0.06)');
        mg.addColorStop(0.4, 'rgba(103,232,249,0.02)');
        mg.addColorStop(1, 'transparent');
        ctx.fillStyle = mg;
        ctx.fillRect(mx - 350, my - 350, 700, 700);
      }

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = c.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    const onLeave = () => { mx = -9999; my = -9999; };

    resize();
    draw();
    c.addEventListener('mousemove', onMove, { passive: true });
    c.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      c.removeEventListener('mousemove', onMove);
      c.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
