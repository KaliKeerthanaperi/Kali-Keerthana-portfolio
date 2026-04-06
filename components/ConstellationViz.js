import { useRef, useEffect } from 'react';

const CATS = {
  data:    { color: '#c4b5fd', r: 196, g: 181, b: 253, label: 'Data & Analytics' },
  bi:      { color: '#fcd34d', r: 252, g: 211, b: 77,  label: 'BI & Visualization' },
  uat:     { color: '#67e8f9', r: 103, g: 232, b: 249, label: 'Quality & Testing' },
  systems: { color: '#6ee7b7', r: 110, g: 231, b: 183, label: 'Systems & Infra' },
  process: { color: '#fda4af', r: 253, g: 164, b: 175, label: 'Process & Docs' },
};

const NODES = [
  { id: 'sql',        label: 'SQL',           cat: 'data',    x: 0.14, y: 0.25, size: 1.4 },
  { id: 'python',     label: 'Python',        cat: 'data',    x: 0.22, y: 0.42, size: 1.2 },
  { id: 'r-lang',     label: 'R',             cat: 'data',    x: 0.08, y: 0.44, size: 0.8 },
  { id: 'data-model', label: 'Data Modeling',  cat: 'data',    x: 0.18, y: 0.10, size: 1.0 },
  { id: 'validation', label: 'Validation',    cat: 'data',    x: 0.10, y: 0.58, size: 1.1 },
  { id: 'powerbi',    label: 'Power BI',      cat: 'bi',      x: 0.80, y: 0.22, size: 1.4 },
  { id: 'dax',        label: 'DAX',           cat: 'bi',      x: 0.74, y: 0.38, size: 0.9 },
  { id: 'tableau',    label: 'Tableau',       cat: 'bi',      x: 0.90, y: 0.32, size: 1.1 },
  { id: 'dashboards', label: 'Dashboards',    cat: 'bi',      x: 0.84, y: 0.48, size: 1.0 },
  { id: 'onestream',  label: 'OneStream',     cat: 'bi',      x: 0.92, y: 0.12, size: 0.7 },
  { id: 'testing',    label: 'Manual Testing', cat: 'uat',     x: 0.46, y: 0.26, size: 1.3 },
  { id: 'test-cases', label: 'Test Cases',    cat: 'uat',     x: 0.54, y: 0.10, size: 1.0 },
  { id: 'jira',       label: 'Jira',          cat: 'uat',     x: 0.50, y: 0.44, size: 1.2 },
  { id: 'confluence',  label: 'Confluence',    cat: 'uat',     x: 0.38, y: 0.52, size: 0.9 },
  { id: 'defects',    label: 'Defect Tracking', cat: 'uat',   x: 0.62, y: 0.50, size: 1.0 },
  { id: 'erp',        label: 'ERP',           cat: 'systems', x: 0.18, y: 0.76, size: 1.2 },
  { id: 'oracle',     label: 'Oracle',        cat: 'systems', x: 0.28, y: 0.88, size: 1.0 },
  { id: 'postgres',   label: 'PostgreSQL',    cat: 'systems', x: 0.08, y: 0.86, size: 0.9 },
  { id: 'mongodb',    label: 'MongoDB',       cat: 'systems', x: 0.30, y: 0.70, size: 0.8 },
  { id: 'gcp',        label: 'GCP',           cat: 'systems', x: 0.14, y: 0.94, size: 0.9 },
  { id: 'agile',      label: 'Agile/Scrum',   cat: 'process', x: 0.72, y: 0.70, size: 1.1 },
  { id: 'excel',      label: 'Excel',         cat: 'process', x: 0.88, y: 0.66, size: 0.7 },
  { id: 'vertex',     label: 'Vertex Tax',    cat: 'process', x: 0.68, y: 0.86, size: 1.0 },
  { id: 'brd',        label: 'BRD/FSD',       cat: 'process', x: 0.86, y: 0.82, size: 0.9 },
  { id: 'stories',    label: 'User Stories',  cat: 'process', x: 0.78, y: 0.94, size: 0.9 },
];

const EDGES = [
  ['sql','python'],['sql','data-model'],['python','r-lang'],['sql','validation'],['python','validation'],
  ['powerbi','dax'],['powerbi','tableau'],['powerbi','dashboards'],['tableau','dashboards'],['powerbi','onestream'],
  ['testing','test-cases'],['testing','jira'],['jira','confluence'],['jira','defects'],['testing','defects'],
  ['erp','oracle'],['oracle','postgres'],['erp','mongodb'],['erp','gcp'],['postgres','gcp'],
  ['agile','brd'],['agile','vertex'],['agile','stories'],['brd','stories'],['agile','excel'],
  ['sql','powerbi'],['sql','testing'],['python','dashboards'],['validation','defects'],
  ['powerbi','testing'],['jira','agile'],['confluence','brd'],['erp','vertex'],
  ['sql','oracle'],['dashboards','excel'],['mongodb','python'],['test-cases','stories'],
];

export default function ConstellationViz({ interactive = true, showLabels = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    let w = 0, h = 0, raf, t = 0;
    let mx = -9999, my = -9999;

    // Node state: positions with mouse offsets
    const state = NODES.map(n => ({
      ...n,
      cat: CATS[n.cat],
      ox: 0, oy: 0, // mouse attraction offset
      phase: Math.random() * Math.PI * 2,
    }));
    const nodeMap = {};
    state.forEach(n => { nodeMap[n.id] = n; });

    // Particles along edges
    const particles = [];
    EDGES.forEach((_, ei) => {
      for (let j = 0; j < 3; j++) {
        particles.push({
          ei,
          t: Math.random(),
          speed: 0.001 + Math.random() * 0.002,
          size: 0.8 + Math.random() * 1.5,
        });
      }
    });

    const resize = () => {
      const rect = c.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);
      if (!w || !h) { raf = requestAnimationFrame(draw); return; }

      // Update node positions + mouse attraction
      state.forEach(n => {
        const px = n.x * w;
        const py = n.y * h;
        const ddx = mx - px;
        const ddy = my - py;
        const dist = Math.sqrt(ddx * ddx + ddy * ddy);
        const radius = 300;
        const influence = Math.max(0, 1 - dist / radius);
        const strength = influence * influence * 0.35 * n.size;
        const targetOx = ddx * strength;
        const targetOy = ddy * strength;
        n.ox += (targetOx - n.ox) * 0.06;
        n.oy += (targetOy - n.oy) * 0.06;
      });

      // Helper to get final position
      const pos = (n) => ({
        px: n.x * w + n.ox,
        py: n.y * h + n.oy,
      });

      // ── Draw connections ──
      EDGES.forEach(([aId, bId]) => {
        const a = nodeMap[aId], b = nodeMap[bId];
        if (!a || !b) return;
        const ap = pos(a), bp = pos(b);

        // Check mouse proximity to midpoint for brightening
        const midX = (ap.px + bp.px) / 2;
        const midY = (ap.py + bp.py) / 2;
        const dMouse = Math.sqrt((mx - midX) ** 2 + (my - midY) ** 2);
        const mouseBoost = Math.max(0, 1 - dMouse / 250);

        const baseAlpha = 0.06 + mouseBoost * 0.2;
        const lineWidth = 0.6 + mouseBoost * 1.8;

        // Gradient connection line
        const g = ctx.createLinearGradient(ap.px, ap.py, bp.px, bp.py);
        g.addColorStop(0, `rgba(${a.cat.r},${a.cat.g},${a.cat.b},${baseAlpha})`);
        g.addColorStop(0.5, `rgba(255,255,255,${baseAlpha * 0.5})`);
        g.addColorStop(1, `rgba(${b.cat.r},${b.cat.g},${b.cat.b},${baseAlpha})`);

        ctx.beginPath();
        ctx.moveTo(ap.px, ap.py);
        ctx.lineTo(bp.px, bp.py);
        ctx.strokeStyle = g;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      });

      // ── Draw energy pulses along connections ──
      particles.forEach(p => {
        p.t = (p.t + p.speed) % 1;
        const [aId, bId] = EDGES[p.ei];
        const a = nodeMap[aId], b = nodeMap[bId];
        if (!a || !b) return;
        const ap = pos(a), bp = pos(b);

        const px = ap.px + (bp.px - ap.px) * p.t;
        const py = ap.py + (bp.py - ap.py) * p.t;
        const pAlpha = Math.sin(p.t * Math.PI) * 0.6;

        if (pAlpha > 0.05) {
          // Glow
          const pg = ctx.createRadialGradient(px, py, 0, px, py, p.size * 4);
          pg.addColorStop(0, `rgba(${a.cat.r},${a.cat.g},${a.cat.b},${pAlpha * 0.3})`);
          pg.addColorStop(1, 'transparent');
          ctx.fillStyle = pg;
          ctx.fillRect(px - p.size * 4, py - p.size * 4, p.size * 8, p.size * 8);

          // Core dot
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${pAlpha * 0.7})`;
          ctx.fill();
        }
      });

      // ── Draw nodes ──
      state.forEach(n => {
        const { px, py } = pos(n);
        const dMouse = Math.sqrt((mx - px) ** 2 + (my - py) ** 2);
        const prox = interactive ? Math.max(0, 1 - dMouse / 180) : 0;
        const pulse = Math.sin(t * 1.5 + n.phase) * 0.15 + 0.85;
        const baseR = 3 + n.size * 5;
        const r = baseR * pulse + prox * 4;

        // Outer halo (always visible)
        const haloR = r * 5;
        const haloAlpha = 0.06 + prox * 0.2;
        const h1 = ctx.createRadialGradient(px, py, 0, px, py, haloR);
        h1.addColorStop(0, `rgba(${n.cat.r},${n.cat.g},${n.cat.b},${haloAlpha})`);
        h1.addColorStop(0.3, `rgba(${n.cat.r},${n.cat.g},${n.cat.b},${haloAlpha * 0.3})`);
        h1.addColorStop(1, 'transparent');
        ctx.fillStyle = h1;
        ctx.beginPath();
        ctx.arc(px, py, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Ring (appears on hover, subtle always)
        const ringR = r * 2;
        const ringAlpha = 0.08 + prox * 0.4;
        ctx.beginPath();
        ctx.arc(px, py, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${n.cat.r},${n.cat.g},${n.cat.b},${ringAlpha})`;
        ctx.lineWidth = 0.5 + prox;
        ctx.stroke();

        // Core gradient sphere
        const cg = ctx.createRadialGradient(px - r * 0.2, py - r * 0.2, 0, px, py, r);
        cg.addColorStop(0, `rgba(255,255,255,${0.9 + prox * 0.1})`);
        cg.addColorStop(0.35, n.cat.color);
        cg.addColorStop(1, `rgba(${n.cat.r},${n.cat.g},${n.cat.b},0.15)`);
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = cg;
        ctx.fill();

        // Inner white highlight
        ctx.beginPath();
        ctx.arc(px - r * 0.15, py - r * 0.15, r * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.25 * pulse + prox * 0.2})`;
        ctx.fill();

        // Label (always show for bigger nodes, show on hover for small)
        if (showLabels && (prox > 0.1 || n.size >= 1.0)) {
          const fs = Math.max(10, 11 + prox * 4);
          const la = n.size >= 1.0 ? 0.5 + prox * 0.5 : prox * 0.9;
          ctx.font = `600 ${fs}px 'Space Grotesk',Inter,sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';

          // Text shadow for readability
          ctx.fillStyle = `rgba(9,9,11,${la * 0.8})`;
          ctx.fillText(n.label, px + 1, py + r + 9);

          ctx.fillStyle = `rgba(${n.cat.r},${n.cat.g},${n.cat.b},${la})`;
          ctx.fillText(n.label, px, py + r + 8);
        }
      });

      // Mouse glow
      if (mx > 0 && my > 0) {
        const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 250);
        mg.addColorStop(0, 'rgba(196,181,253,0.04)');
        mg.addColorStop(0.5, 'rgba(103,232,249,0.015)');
        mg.addColorStop(1, 'transparent');
        ctx.fillStyle = mg;
        ctx.fillRect(mx - 250, my - 250, 500, 500);
      }

      // Category legend (bottom-left)
      const legendY = h - 18;
      let legendX = 16;
      ctx.font = '500 9px "JetBrains Mono",monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      Object.values(CATS).forEach(cat => {
        ctx.beginPath();
        ctx.arc(legendX, legendY, 3, 0, Math.PI * 2);
        ctx.fillStyle = cat.color;
        ctx.fill();
        ctx.fillStyle = `rgba(${cat.r},${cat.g},${cat.b},0.5)`;
        ctx.fillText(cat.label, legendX + 7, legendY);
        legendX += ctx.measureText(cat.label).width + 24;
      });

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      if (!interactive) return;
      const rect = c.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    const onTouch = (e) => {
      if (!interactive || !e.touches.length) return;
      const rect = c.getBoundingClientRect();
      mx = e.touches[0].clientX - rect.left;
      my = e.touches[0].clientY - rect.top;
    };
    const onLeave = () => { mx = -9999; my = -9999; };

    const ro = new ResizeObserver(resize);
    ro.observe(c);
    resize();
    raf = requestAnimationFrame(draw);

    c.addEventListener('mousemove', onMove, { passive: true });
    c.addEventListener('touchmove', onTouch, { passive: true });
    c.addEventListener('mouseleave', onLeave);
    c.addEventListener('touchend', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      c.removeEventListener('mousemove', onMove);
      c.removeEventListener('touchmove', onTouch);
      c.removeEventListener('mouseleave', onLeave);
      c.removeEventListener('touchend', onLeave);
    };
  }, [interactive, showLabels]);

  return <canvas ref={ref} style={{ display: 'block', width: '100%', height: '100%' }} />;
}
