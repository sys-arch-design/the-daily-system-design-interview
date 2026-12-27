(function () {
  "use strict";

  var SIM_CSS = [
    ":root {",
    "  --sim-bg: #f8fafc;",
    "  --sim-card-bg: #ffffff;",
    "  --sim-border: #cbd5e1;",
    "  --sim-text: #0f172a;",
    "  --sim-muted: #475569;",
    "  --sim-ok: #10b981;",
    "  --sim-warn: #f59e0b;",
    "  --sim-err: #ef4444;",
    "  --sim-accent: #2563eb;",
    "}",
    "[data-md-color-scheme='slate'] {",
    "  --sim-bg: #1e293b;",
    "  --sim-card-bg: #0f172a;",
    "  --sim-border: #334155;",
    "  --sim-text: #f1f5f9;",
    "  --sim-muted: #94a3b8;",
    "  --sim-ok: #34d399;",
    "  --sim-warn: #fbbf24;",
    "  --sim-err: #f87171;",
    "  --sim-accent: #60a5fa;",
    "}",
    "@keyframes sim-dash { to { stroke-dashoffset: -24; } }",
    ".sim-flow-line { stroke-dasharray: 6 6; animation: sim-dash 1.1s linear infinite; }",
    ".sim-card {",
    "  background: var(--sim-bg);",
    "  border: 1px solid var(--sim-border);",
    "  border-radius: 14px;",
    "  padding: 1.1rem 1.25rem;",
    "  margin: 1.25rem 0;",
    "  color: var(--sim-text);",
    "  font-size: 0.88rem;",
    "  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);",
    "}",
    ".sim-header {",
    "  display: flex; flex-wrap: wrap; justify-content: space-between;",
    "  align-items: center; gap: 0.5rem; margin-bottom: 0.9rem;",
    "}",
    ".sim-title { font-weight: 700; font-size: 0.98rem; }",
    ".sim-badge {",
    "  padding: 0.22rem 0.65rem; border-radius: 999px;",
    "  font-size: 0.76rem; font-weight: 700; display: inline-block;",
    "}",
    ".sim-badge--ok { background: rgba(16,185,129,0.16); color: var(--sim-ok); }",
    ".sim-badge--warn { background: rgba(245,158,11,0.16); color: var(--sim-warn); }",
    ".sim-badge--err { background: rgba(239,68,68,0.18); color: var(--sim-err); }",
    ".sim-controls { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.95rem; }",
    ".sim-btn {",
    "  appearance: none; -webkit-appearance: none;",
    "  border: 1px solid var(--sim-border); background: var(--sim-card-bg);",
    "  color: var(--sim-text); border-radius: 8px; padding: 0.42rem 0.8rem;",
    "  font-size: 0.8rem; font-weight: 600; cursor: pointer;",
    "  transition: all 0.15s ease; line-height: 1.3;",
    "}",
    ".sim-btn:hover { border-color: var(--sim-accent); transform: translateY(-1px); }",
    ".sim-btn--active { background: var(--sim-accent); border-color: var(--sim-accent); color: #ffffff; }",
    ".sim-btn--ok.sim-btn--active { background: var(--sim-ok); border-color: var(--sim-ok); color: #052e16; }",
    ".sim-btn--accent { border-color: var(--sim-accent); }",
    ".sim-svg-wrap {",
    "  background: var(--sim-card-bg); border: 1px solid var(--sim-border);",
    "  border-radius: 10px; padding: 0.65rem; margin-bottom: 0.85rem; overflow-x: auto;",
    "}",
    ".sim-svg-wrap svg { width: 100%; height: auto; display: block; }",
    ".sim-banner {",
    "  background: var(--sim-card-bg); border: 1px dashed var(--sim-border);",
    "  border-radius: 8px; padding: 0.45rem 0.75rem; text-align: center;",
    "  font-weight: 600; margin-bottom: 0.75rem;",
    "}",
    ".sim-nodes {",
    "  display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));",
    "  gap: 0.65rem; margin-bottom: 0.85rem;",
    "}",
    ".sim-nodes--4 { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }",
    ".sim-node {",
    "  background: var(--sim-card-bg); border: 1px solid var(--sim-border);",
    "  border-radius: 10px; padding: 0.75rem; transition: border-color 0.2s ease;",
    "}",
    ".sim-node--hot { border-color: var(--sim-err); box-shadow: 0 0 0 2px rgba(239,68,68,0.16); }",
    ".sim-node--warn { border-color: var(--sim-warn); }",
    ".sim-node__title { font-weight: 700; font-size: 0.82rem; margin-bottom: 0.5rem; }",
    ".sim-meter { margin-bottom: 0.5rem; }",
    ".sim-meter__head {",
    "  display: flex; justify-content: space-between; font-size: 0.76rem;",
    "  color: var(--sim-muted); margin-bottom: 0.22rem;",
    "}",
    ".sim-meter__head strong { color: var(--sim-text); }",
    ".sim-meter__track {",
    "  height: 9px; border-radius: 999px; background: var(--sim-border); overflow: hidden;",
    "}",
    ".sim-meter__fill { height: 100%; border-radius: 999px; transition: width 0.25s ease, background-color 0.25s ease; }",
    ".sim-stats {",
    "  display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));",
    "  gap: 0.55rem; margin-bottom: 0.75rem;",
    "}",
    ".sim-stat {",
    "  background: var(--sim-card-bg); border: 1px solid var(--sim-border);",
    "  border-radius: 8px; padding: 0.55rem 0.7rem;",
    "}",
    ".sim-stat span { display: block; font-size: 0.72rem; color: var(--sim-muted); margin-bottom: 0.15rem; }",
    ".sim-stat strong { font-size: 0.82rem; }",
    ".sim-slider-row { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 0.85rem; }",
    ".sim-range { width: 100%; accent-color: var(--sim-accent); cursor: pointer; }",
    ".sim-flow {",
    "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;",
    "  gap: 0.5rem; margin-bottom: 0.85rem;",
    "}",
    ".sim-box {",
    "  flex: 1 1 150px; background: var(--sim-card-bg); border: 1px solid var(--sim-border);",
    "  border-radius: 10px; padding: 0.65rem; text-align: center;",
    "}",
    ".sim-box--ok { border-color: var(--sim-ok); }",
    ".sim-box--hot { border-color: var(--sim-err); box-shadow: 0 0 0 2px rgba(239,68,68,0.16); }",
    ".sim-box--muted { opacity: 0.7; border-style: dashed; }",
    ".sim-box__k { font-size: 0.72rem; color: var(--sim-muted); }",
    ".sim-box__v { font-weight: 700; font-size: 0.92rem; margin: 0.15rem 0; }",
    ".sim-box__s { font-size: 0.74rem; color: var(--sim-muted); }",
    ".sim-arrow { font-weight: 700; font-size: 1.15rem; color: var(--sim-muted); }",
    ".sim-pod-inner { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 0.45rem; }",
    ".sim-chip {",
    "  background: rgba(37,99,235,0.14); color: var(--sim-accent);",
    "  padding: 0.18rem 0.48rem; border-radius: 6px; font-size: 0.74rem; font-weight: 600;",
    "}",
    ".sim-chip--sub { background: rgba(16,185,129,0.14); color: var(--sim-ok); }",
    ".sim-pod-meta { font-size: 0.74rem; color: var(--sim-muted); }",
    ".sim-chart {",
    "  display: grid; grid-template-columns: repeat(10, 1fr); gap: 0.4rem;",
    "  align-items: end; height: 160px; background: var(--sim-card-bg);",
    "  border: 1px solid var(--sim-border); border-radius: 10px;",
    "  padding: 0.8rem 0.6rem 0.45rem; margin-bottom: 0.6rem;",
    "}",
    ".sim-col { display: flex; flex-direction: column; align-items: center; height: 100%; }",
    ".sim-col__bars {",
    "  position: relative; width: 100%; flex: 1; display: flex;",
    "  align-items: flex-end; justify-content: center; gap: 2px;",
    "}",
    ".sim-bar { width: 42%; border-radius: 4px 4px 0 0; transition: height 0.25s ease; }",
    ".sim-bar--cap { background: rgba(16,185,129,0.45); border: 1px solid var(--sim-ok); }",
    ".sim-bar--dem { background: var(--sim-accent); }",
    ".sim-bar--err { background: var(--sim-err); }",
    ".sim-col__lbl { font-size: 0.7rem; color: var(--sim-muted); margin-top: 0.3rem; }",
    ".sim-legend {",
    "  display: flex; flex-wrap: wrap; gap: 0.9rem; font-size: 0.76rem;",
    "  color: var(--sim-muted); margin-bottom: 0.65rem;",
    "}",
    ".sim-dot {",
    "  display: inline-block; width: 10px; height: 10px; border-radius: 3px;",
    "  margin-right: 0.3rem; vertical-align: middle;",
    "}",
    ".sim-dot--cap { background: var(--sim-ok); }",
    ".sim-dot--dem { background: var(--sim-accent); }",
    ".sim-dot--err { background: var(--sim-err); }",
    ".sim-note {",
    "  background: var(--sim-card-bg); border-left: 3px solid var(--sim-accent);",
    "  border-radius: 6px; padding: 0.6rem 0.8rem; font-size: 0.82rem; color: var(--sim-text);",
    "}"
  ].join("\n");

  function injectStyles() {
    if (document.getElementById("sim-inline-styles")) return;
    var style = document.createElement("style");
    style.id = "sim-inline-styles";
    style.textContent = SIM_CSS;
    document.head.appendChild(style);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else if (k.indexOf("on") === 0) node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (children) {
      children.forEach(function (c) {
        if (c) node.appendChild(c);
      });
    }
    return node;
  }

  function badgeClass(level) {
    if (level === "ok") return "sim-badge sim-badge--ok";
    if (level === "warn") return "sim-badge sim-badge--warn";
    return "sim-badge sim-badge--err";
  }

  function barColor(pct) {
    if (pct >= 85) return "var(--sim-err)";
    if (pct >= 65) return "var(--sim-warn)";
    return "var(--sim-ok)";
  }

  function makeMeter(label, pct, sub) {
    var clamped = Math.min(100, Math.max(0, Math.round(pct)));
    return el("div", { className: "sim-meter" }, [
      el("div", { className: "sim-meter__head" }, [
        el("span", { text: label }),
        el("strong", { text: clamped + "%" + (sub ? " " + sub : "") })
      ]),
      el("div", { className: "sim-meter__track" }, [
        el("div", {
          className: "sim-meter__fill",
          style: "width:" + clamped + "%;background:" + barColor(clamped) + ";"
        })
      ])
    ]);
  }

  function makeBtn(label, active, onClick, extraCls) {
    return el("button", {
      type: "button",
      className: "sim-btn" + (active ? " sim-btn--active" : "") + (extraCls ? " " + extraCls : ""),
      text: label,
      onClick: onClick
    });
  }

  /* =========================================================
     1. High CPU (90%) / Low Memory (30%) Simulator
     ========================================================= */
  function initCpuMemSim(root) {
    var state = { mode: "current", spike: false };

    var presets = {
      current: {
        title: "1 General-Purpose Node (8 vCPU / 32 GB)",
        nodes: [{ name: "App-1", cpu: 90, mem: 30 }],
        latency: "420 ms",
        status: ["CPU Saturated", "err"],
        ha: "Single Point of Failure",
        note: "CPU is pinned at 90% while 70% of RAM sits idle. Any traffic burst causes 5xx timeouts."
      },
      vertical: {
        title: "1 Larger Node (16 vCPU / 64 GB)",
        nodes: [{ name: "App-1 (2x)", cpu: 45, mem: 15 }],
        latency: "95 ms",
        status: ["Fast Stopgap", "warn"],
        ha: "Single Point of Failure",
        note: "Halves CPU quickly with zero code changes, but wastes 85% of RAM and keeps a single point of failure."
      },
      horizontal: {
        title: "3 Compute-Optimized Nodes (4 vCPU / 8 GB each)",
        nodes: [
          { name: "App-1", cpu: 30, mem: 42 },
          { name: "App-2", cpu: 30, mem: 42 },
          { name: "App-3", cpu: 30, mem: 42 }
        ],
        latency: "42 ms",
        status: ["Balanced & Resilient", "ok"],
        ha: "High Availability (N+1)",
        note: "Load balancer spreads requests across compute-optimized nodes—eliminating idle RAM waste and adding fault tolerance."
      }
    };

    function buildSvg(p, mult) {
      var isHoriz = state.mode === "horizontal";
      var stroke = state.spike && state.mode === "current" ? "#ef4444" : "#2563eb";
      var lines = "";
      var boxes = "";

      if (isHoriz) {
        var ys = [22, 68, 114];
        p.nodes.forEach(function (n, i) {
          var cpu = Math.min(100, Math.round(n.cpu * mult));
          var col = cpu >= 85 ? "#ef4444" : cpu >= 65 ? "#f59e0b" : "#10b981";
          lines += '<line x1="335" y1="84" x2="430" y2="' + (ys[i] + 18) + '" stroke="' + col + '" stroke-width="2.5" class="sim-flow-line"/>';
          boxes +=
            '<rect x="430" y="' + ys[i] + '" width="190" height="36" rx="8" fill="var(--sim-bg)" stroke="' + col + '" stroke-width="2"/>' +
            '<text x="525" y="' + (ys[i] + 15) + '" text-anchor="middle" fill="var(--sim-text)" font-size="11" font-weight="700">' + n.name + ' (Compute)</text>' +
            '<text x="525" y="' + (ys[i] + 29) + '" text-anchor="middle" fill="var(--sim-muted)" font-size="10">CPU ' + cpu + '% · RAM ' + Math.min(100, Math.round(n.mem * (state.spike ? 1.15 : 1))) + '%</text>';
        });
      } else {
        var n0 = p.nodes[0];
        var cpu0 = Math.min(100, Math.round(n0.cpu * mult));
        var col0 = cpu0 >= 85 ? "#ef4444" : cpu0 >= 65 ? "#f59e0b" : "#10b981";
        lines = '<line x1="165" y1="84" x2="415" y2="84" stroke="' + col0 + '" stroke-width="3" class="sim-flow-line"/>';
        boxes =
          '<rect x="415" y="48" width="205" height="72" rx="10" fill="var(--sim-bg)" stroke="' + col0 + '" stroke-width="2.5"/>' +
          '<text x="517" y="75" text-anchor="middle" fill="var(--sim-text)" font-size="12" font-weight="700">' + n0.name + '</text>' +
          '<text x="517" y="95" text-anchor="middle" fill="' + col0 + '" font-size="11" font-weight="700">CPU ' + cpu0 + '% · RAM ' + n0.mem + '%</text>' +
          '<text x="517" y="110" text-anchor="middle" fill="var(--sim-muted)" font-size="9.5">Single Point of Failure</text>';
      }

      var lbBox = isHoriz
        ? '<line x1="165" y1="84" x2="225" y2="84" stroke="' + stroke + '" stroke-width="2.5" class="sim-flow-line"/>' +
          '<rect x="225" y="60" width="110" height="48" rx="9" fill="var(--sim-bg)" stroke="#2563eb" stroke-width="2"/>' +
          '<text x="280" y="81" text-anchor="middle" fill="var(--sim-text)" font-size="11" font-weight="700">L7 Load</text>' +
          '<text x="280" y="96" text-anchor="middle" fill="var(--sim-text)" font-size="11" font-weight="700">Balancer</text>'
        : "";

      return (
        '<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="20" y="60" width="145" height="48" rx="9" fill="var(--sim-bg)" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="92" y="81" text-anchor="middle" fill="var(--sim-text)" font-size="11.5" font-weight="700">Incoming Traffic</text>' +
        '<text x="92" y="97" text-anchor="middle" fill="var(--sim-muted)" font-size="10">' + (state.spike ? "Burst (+45% RPS)" : "Normal Load") + '</text>' +
        lbBox + lines + boxes +
        '</svg>'
      );
    }

    function render() {
      root.innerHTML = "";
      var p = presets[state.mode];
      var mult = state.spike ? 1.45 : 1;

      root.appendChild(
        el("div", { className: "sim-header" }, [
          el("div", { className: "sim-title", text: "Interactive Diagram: Vertical vs. Horizontal Scaling" }),
          el("span", {
            className: badgeClass(state.spike && state.mode === "current" ? "err" : p.status[1]),
            text: state.spike && state.mode === "current" ? "503 Overloaded!" : p.status[0]
          })
        ])
      );

      root.appendChild(
        el("div", { className: "sim-controls" }, [
          makeBtn("Current (1 Node)", state.mode === "current", function () { state.mode = "current"; render(); }),
          makeBtn("Scale Vertically", state.mode === "vertical", function () { state.mode = "vertical"; render(); }),
          makeBtn("Scale Horizontally (Compute)", state.mode === "horizontal", function () { state.mode = "horizontal"; render(); }),
          makeBtn(state.spike ? "Stop +45% Spike" : "Simulate +45% Spike", state.spike, function () { state.spike = !state.spike; render(); }, "sim-btn--accent")
        ])
      );

      root.appendChild(el("div", { className: "sim-svg-wrap", html: buildSvg(p, mult) }));

      var grid = el("div", { className: "sim-nodes" });
      p.nodes.forEach(function (n) {
        var cpu = Math.min(100, Math.round(n.cpu * mult));
        var mem = Math.min(100, Math.round(n.mem * (state.spike ? 1.15 : 1)));
        grid.appendChild(
          el("div", { className: "sim-node" + (cpu >= 95 ? " sim-node--hot" : "") }, [
            el("div", { className: "sim-node__title", text: n.name }),
            makeMeter("CPU", cpu),
            makeMeter("Memory", mem)
          ])
        );
      });

      var p99 = state.spike
        ? (state.mode === "current" ? "2,400 ms (Timeouts)" : state.mode === "vertical" ? "165 ms" : "58 ms")
        : p.latency;

      root.appendChild(grid);
      root.appendChild(
        el("div", { className: "sim-stats" }, [
          el("div", { className: "sim-stat", html: "<span>Topology</span><strong>" + p.title + "</strong>" }),
          el("div", { className: "sim-stat", html: "<span>p99 Latency</span><strong>" + p99 + "</strong>" }),
          el("div", { className: "sim-stat", html: "<span>Availability</span><strong>" + p.ha + "</strong>" })
        ])
      );
      root.appendChild(el("div", { className: "sim-note", text: p.note }));
    }

    render();
  }

  /* =========================================================
     2. Load Balancer Imbalance Simulator
     ========================================================= */
  function initLbImbalanceSim(root) {
    var state = { scenario: "sticky" };

    var scenarios = {
      sticky: {
        badge: ["Skewed (Sticky Sessions)", "err"],
        lb: "L7 LB (Cookie Affinity ON)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 68, conns: 65 },
          { name: "App-2 (AZ-A)", rps: 11, conns: 12 },
          { name: "App-3 (AZ-B)", rps: 10, conns: 11 },
          { name: "App-4 (AZ-B)", rps: 11, conns: 12 }
        ],
        clue: "Clue: A few whale clients / corporate NAT IPs are pinned to App-1 via session cookies.",
        fix: "Fix: Move session state to Redis and disable sticky sessions."
      },
      l4: {
        badge: ["Skewed (L4 HTTP/2 Pinning)", "warn"],
        lb: "L4 LB (TCP Connection Level)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 62, conns: 25 },
          { name: "App-2 (AZ-A)", rps: 13, conns: 25 },
          { name: "App-3 (AZ-B)", rps: 12, conns: 25 },
          { name: "App-4 (AZ-B)", rps: 13, conns: 25 }
        ],
        clue: "Clue: All 4 nodes have 25% of TCP connections, but App-1 handles 62% of multiplexed HTTP/2 / gRPC requests.",
        fix: "Fix: Upgrade to an L7 load balancer or enforce max connection age so clients reconnect."
      },
      az: {
        badge: ["Skewed (Uneven AZ Split)", "warn"],
        lb: "LB (Cross-Zone OFF)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 50, conns: 50 },
          { name: "App-2 (AZ-B)", rps: 17, conns: 17 },
          { name: "App-3 (AZ-B)", rps: 17, conns: 17 },
          { name: "App-4 (AZ-B)", rps: 16, conns: 16 }
        ],
        clue: "Clue: AZ-A has 1 node taking 50% of DNS traffic, while AZ-B splits its 50% across 3 nodes (~17% each).",
        fix: "Fix: Enable cross-zone load balancing or spread instances evenly (2 per AZ)."
      },
      fixed: {
        badge: ["Balanced (Fixed)", "ok"],
        lb: "L7 LB (Least Requests + Cross-Zone)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 25, conns: 25 },
          { name: "App-2 (AZ-A)", rps: 25, conns: 25 },
          { name: "App-3 (AZ-B)", rps: 25, conns: 25 },
          { name: "App-4 (AZ-B)", rps: 25, conns: 25 }
        ],
        clue: "Clue: Stateless Redis sessions + L7 request-level routing + even AZ placement.",
        fix: "Result: Traffic, active connections, and p95 latency stay evenly distributed across all 4 targets."
      }
    };

    function buildSvg(s) {
      var ys = [14, 56, 98, 140];
      var lines = "";
      var boxes = "";
      s.nodes.forEach(function (n, i) {
        var hot = n.rps >= 45;
        var col = hot ? "#ef4444" : "#10b981";
        var sw = hot ? "4" : "1.8";
        lines += '<line x1="295" y1="92" x2="420" y2="' + (ys[i] + 16) + '" stroke="' + col + '" stroke-width="' + sw + '" class="sim-flow-line"/>';
        boxes +=
          '<rect x="420" y="' + ys[i] + '" width="200" height="32" rx="7" fill="var(--sim-bg)" stroke="' + col + '" stroke-width="2"/>' +
          '<text x="520" y="' + (ys[i] + 14) + '" text-anchor="middle" fill="var(--sim-text)" font-size="10.5" font-weight="700">' + n.name + '</text>' +
          '<text x="520" y="' + (ys[i] + 26) + '" text-anchor="middle" fill="' + col + '" font-size="9.5" font-weight="700">' + n.rps + '% RPS · ' + n.conns + '% TCP</text>';
      });
      return (
        '<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="16" y="68" width="110" height="48" rx="8" fill="var(--sim-bg)" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="71" y="96" text-anchor="middle" fill="var(--sim-text)" font-size="11.5" font-weight="700">Clients</text>' +
        '<line x1="126" y1="92" x2="165" y2="92" stroke="#2563eb" stroke-width="2.5" class="sim-flow-line"/>' +
        '<rect x="165" y="64" width="130" height="56" rx="9" fill="var(--sim-bg)" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="230" y="88" text-anchor="middle" fill="var(--sim-text)" font-size="10.5" font-weight="700">Load Balancer</text>' +
        '<text x="230" y="104" text-anchor="middle" fill="var(--sim-muted)" font-size="9">' + s.lb + '</text>' +
        lines + boxes +
        '</svg>'
      );
    }

    function render() {
      root.innerHTML = "";
      var s = scenarios[state.scenario];

      root.appendChild(
        el("div", { className: "sim-header" }, [
          el("div", { className: "sim-title", text: "Interactive Diagram: Why 1 of 4 Instances Runs Hot" }),
          el("span", { className: badgeClass(s.badge[1]), text: s.badge[0] })
        ])
      );

      root.appendChild(
        el("div", { className: "sim-controls" }, [
          makeBtn("Sticky Sessions", state.scenario === "sticky", function () { state.scenario = "sticky"; render(); }),
          makeBtn("L4 HTTP/2 Pinning", state.scenario === "l4", function () { state.scenario = "l4"; render(); }),
          makeBtn("Uneven AZ Split", state.scenario === "az", function () { state.scenario = "az"; render(); }),
          makeBtn("Apply Fix (Balanced)", state.scenario === "fixed", function () { state.scenario = "fixed"; render(); }, "sim-btn--ok")
        ])
      );

      root.appendChild(el("div", { className: "sim-svg-wrap", html: buildSvg(s) }));

      var grid = el("div", { className: "sim-nodes sim-nodes--4" });
      s.nodes.forEach(function (n) {
        grid.appendChild(
          el("div", { className: "sim-node" + (n.rps >= 45 ? " sim-node--hot" : "") }, [
            el("div", { className: "sim-node__title", text: n.name }),
            makeMeter("RPS Share", n.rps),
            makeMeter("TCP Conns", n.conns)
          ])
        );
      });
      root.appendChild(grid);
      root.appendChild(el("div", { className: "sim-note", html: "<strong>" + s.clue + "</strong><br/>" + s.fix }));
    }

    render();
  }

  /* =========================================================
     3. K8s Scale-Up DB Connection Storm Simulator
     ========================================================= */
  function initK8sDbSim(root) {
    var state = { pods: 5, pooler: false, timer: null };
    var maxDbConns = 200;

    function stopAnim() {
      if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
      }
    }

    function render() {
      root.innerHTML = "";
      var perPod = state.pooler ? 8 : 20;
      var podConns = state.pods * perPod;
      var dbConns = state.pooler ? Math.min(80, Math.round(15 + state.pods * 1.3)) : podConns;
      var dbPct = Math.min(100, Math.round((dbConns / maxDbConns) * 100));
      var crashed = !state.pooler && dbConns > maxDbConns;
      var level = crashed ? "err" : dbPct >= 75 ? "warn" : "ok";
      var label = crashed ? "DB CRASHED (max_connections exceeded!)" : dbPct >= 75 ? "DB Near Limit" : "Database Healthy";

      root.appendChild(
        el("div", { className: "sim-header" }, [
          el("div", { className: "sim-title", text: "Interactive Simulator: K8s Pod Scale-Up vs. Database Connections" }),
          el("span", { className: badgeClass(level), text: label })
        ])
      );

      var slider = el("input", {
        type: "range", min: "5", max: "50", step: "1",
        value: String(state.pods), className: "sim-range"
      });
      slider.addEventListener("input", function (e) {
        stopAnim();
        state.pods = parseInt(e.target.value, 10);
        render();
      });

      root.appendChild(
        el("div", { className: "sim-controls" }, [
          makeBtn(state.pooler ? "PgBouncer Pooler: ON" : "PgBouncer Pooler: OFF", state.pooler, function () {
            state.pooler = !state.pooler; render();
          }, state.pooler ? "sim-btn--ok" : ""),
          makeBtn(state.timer ? "Stop Spike" : "Auto-Simulate 5 \u2192 50 Spike", !!state.timer, function () {
            if (state.timer) { stopAnim(); render(); return; }
            state.pods = 5;
            render();
            state.timer = setInterval(function () {
              if (state.pods >= 50) { stopAnim(); render(); return; }
              state.pods = Math.min(50, state.pods + 3);
              render();
            }, 220);
          }, "sim-btn--accent")
        ])
      );

      root.appendChild(
        el("div", { className: "sim-slider-row" }, [
          el("label", { html: "Active Kubernetes Pods: <strong>" + state.pods + "</strong> (" + perPod + " conns/pod)" }),
          slider
        ])
      );

      var flow = el("div", { className: "sim-flow" }, [
        el("div", { className: "sim-box" }, [
          el("div", { className: "sim-box__k", text: "Kubernetes HPA" }),
          el("div", { className: "sim-box__v", text: state.pods + " Pods" }),
          el("div", { className: "sim-box__s", text: podConns + " app connections" })
        ]),
        el("div", { className: "sim-arrow", text: "\u2192" }),
        el("div", { className: "sim-box" + (state.pooler ? " sim-box--ok" : " sim-box--muted") }, [
          el("div", { className: "sim-box__k", text: "Connection Pooler" }),
          el("div", { className: "sim-box__v", text: state.pooler ? "PgBouncer (Tx Mode)" : "Bypassed" }),
          el("div", { className: "sim-box__s", text: state.pooler ? "Multiplexed to \u2264 80 DB conns" : "Direct 1:1 to DB" })
        ]),
        el("div", { className: "sim-arrow", text: "\u2192" }),
        el("div", { className: "sim-box" + (crashed ? " sim-box--hot" : " sim-box--ok") }, [
          el("div", { className: "sim-box__k", text: "Primary Database" }),
          el("div", { className: "sim-box__v", text: dbConns + " / " + maxDbConns }),
          el("div", { className: "sim-box__s", text: crashed ? "503 FATAL: too many clients" : "Stable & responsive" })
        ])
      ]);

      root.appendChild(flow);
      root.appendChild(makeMeter("DB Connection Pool Utilization", dbPct, "(" + dbConns + " / " + maxDbConns + ")"));
      root.appendChild(
        el("div", {
          className: "sim-note",
          text: state.pooler
            ? "With PgBouncer in transaction pooling mode, scaling to 50 pods keeps real DB connections capped at 80—zero connection storm."
            : "Without a pooler, crossing 10 pods (200+ connections) exhausts max_connections and takes the database down."
        })
      );
    }

    render();
  }

  /* =========================================================
     4. Why Kubernetes Pods Simulator
     ========================================================= */
  function initK8sPodSim(root) {
    var state = {
      pods: [
        { id: 1, ver: "v1", status: "Running", node: "Node-A" },
        { id: 2, ver: "v1", status: "Running", node: "Node-B" }
      ],
      nextId: 3,
      log: "2 healthy Pods running. Each Pod wraps an App Container + Sidecar sharing localhost & volume."
    };

    function render() {
      root.innerHTML = "";
      var healthy = state.pods.filter(function (p) { return p.status === "Running"; }).length;

      root.appendChild(
        el("div", { className: "sim-header" }, [
          el("div", { className: "sim-title", text: "Interactive Cluster: Self-Healing, Scaling & Rolling Updates" }),
          el("span", { className: badgeClass(healthy === state.pods.length ? "ok" : "warn"), text: healthy + " / " + state.pods.length + " Ready" })
        ])
      );

      root.appendChild(
        el("div", { className: "sim-controls" }, [
          makeBtn("Scale Up (+1 Pod)", false, function () {
            if (state.pods.length >= 6) { state.log = "Reached demo cap of 6 Pods."; render(); return; }
            var node = state.pods.length % 2 === 0 ? "Node-A" : "Node-B";
            var ver = state.pods[0] ? state.pods[0].ver : "v1";
            state.pods.push({ id: state.nextId++, ver: ver, status: "Running", node: node });
            state.log = "Scaled horizontally to " + state.pods.length + " Pods across worker nodes.";
            render();
          }),
          makeBtn("Scale Down (-1 Pod)", false, function () {
            if (state.pods.length <= 1) { state.log = "Keeping at least 1 Pod running for availability."; render(); return; }
            state.pods.pop();
            state.log = "Scaled down to " + state.pods.length + " Pods to save compute cost.";
            render();
          }),
          makeBtn("Crash a Pod (Self-Heal)", false, function () {
            var target = state.pods[0];
            if (!target) return;
            target.status = "Crashed";
            state.log = "Pod-" + target.id + " failed health check! Kubernetes is scheduling a replacement...";
            render();
            setTimeout(function () {
              var oldId = target.id;
              target.id = state.nextId++;
              target.status = "Running";
              state.log = "Self-healed: replaced crashed Pod-" + oldId + " with healthy Pod-" + target.id + " automatically.";
              render();
            }, 900);
          }, "sim-btn--accent"),
          makeBtn("Rolling Update (v1 \u2194 v2)", false, function () {
            var nextVer = state.pods[0] && state.pods[0].ver === "v1" ? "v2" : "v1";
            state.log = "Starting zero-downtime rolling update to " + nextVer + "...";
            render();
            state.pods.forEach(function (pod, idx) {
              setTimeout(function () {
                pod.status = "Updating";
                render();
                setTimeout(function () {
                  pod.ver = nextVer;
                  pod.status = "Running";
                  if (idx === state.pods.length - 1) {
                    state.log = "Rolling update complete: all " + state.pods.length + " Pods now running " + nextVer + " with zero downtime.";
                  }
                  render();
                }, 350);
              }, idx * 450);
            });
          }, "sim-btn--ok")
        ])
      );

      var grid = el("div", { className: "sim-nodes" });
      state.pods.forEach(function (p) {
        var cls = "sim-node" + (p.status === "Crashed" ? " sim-node--hot" : p.status === "Updating" ? " sim-node--warn" : "");
        grid.appendChild(
          el("div", { className: cls }, [
            el("div", { className: "sim-node__title", text: "Pod-" + p.id + " (" + p.ver + ") \u00b7 " + p.node }),
            el("div", { className: "sim-pod-inner" }, [
              el("span", { className: "sim-chip", text: "App Container" }),
              el("span", { className: "sim-chip sim-chip--sub", text: "Log/TLS Sidecar" })
            ]),
            el("div", { className: "sim-pod-meta", text: "Shared localhost + Volume \u00b7 " + p.status })
          ])
        );
      });

      root.appendChild(grid);
      root.appendChild(el("div", { className: "sim-note", text: state.log }));
    }

    render();
  }

  /* =========================================================
     5. Hybrid Scaling Strategy (24h Traffic + Promo Spike)
     ========================================================= */
  function initHybridScaleSim(root) {
    var state = { scheduled: true, hpa: true, promo: false };

    function render() {
      root.innerHTML = "";
      var hours = ["00h", "04h", "08h", "10h", "12h", "14h", "16h", "18h", "20h", "22h"];
      var demand = [20, 18, 45, 72, 80, 76, 70, 52, 30, 22];
      if (state.promo) demand[5] = 98;

      var cap = demand.map(function (d, i) {
        var base = 30;
        var sched = (state.scheduled && i >= 2 && i <= 7) ? 75 : base;
        if (!state.hpa) return sched;
        return Math.min(100, Math.max(sched, d + 8));
      });

      var overloaded = demand.some(function (d, i) { return d > cap[i]; });
      var level = overloaded ? "err" : state.promo ? "warn" : "ok";
      var badge = overloaded
        ? "Capacity Deficit (Latency Spike!)"
        : state.promo
        ? "Promo Absorbed (HPA + Ceiling)"
        : "Optimal Cost & Headroom";

      root.appendChild(
        el("div", { className: "sim-header" }, [
          el("div", { className: "sim-title", text: "Interactive 24h Traffic Simulator: Baseline + Scheduled + Reactive HPA" }),
          el("span", { className: badgeClass(level), text: badge })
        ])
      );

      root.appendChild(
        el("div", { className: "sim-controls" }, [
          makeBtn("Scheduled Pre-Warming: " + (state.scheduled ? "ON" : "OFF"), state.scheduled, function () {
            state.scheduled = !state.scheduled; render();
          }, state.scheduled ? "sim-btn--ok" : ""),
          makeBtn("Reactive HPA: " + (state.hpa ? "ON" : "OFF"), state.hpa, function () {
            state.hpa = !state.hpa; render();
          }, state.hpa ? "sim-btn--ok" : ""),
          makeBtn(state.promo ? "Clear Promo Spike" : "Trigger Flash Promo (14h)", state.promo, function () {
            state.promo = !state.promo; render();
          }, "sim-btn--accent")
        ])
      );

      var bars = el("div", { className: "sim-chart" });
      hours.forEach(function (h, i) {
        var d = demand[i];
        var c = cap[i];
        var breach = d > c;
        bars.appendChild(
          el("div", { className: "sim-col" }, [
            el("div", { className: "sim-col__bars" }, [
              el("div", { className: "sim-bar sim-bar--cap", style: "height:" + c + "%;", title: "Provisioned Capacity: " + c + "%" }),
              el("div", { className: "sim-bar " + (breach ? "sim-bar--err" : "sim-bar--dem"), style: "height:" + d + "%;", title: "Live Demand: " + d + "%" })
            ]),
            el("div", { className: "sim-col__lbl", text: h })
          ])
        );
      });

      root.appendChild(bars);
      root.appendChild(
        el("div", { className: "sim-legend" }, [
          el("span", { html: '<i class="sim-dot sim-dot--cap"></i> Provisioned Capacity' }),
          el("span", { html: '<i class="sim-dot sim-dot--dem"></i> Live Traffic Demand' }),
          el("span", { html: '<i class="sim-dot sim-dot--err"></i> Unserved / Throttled Spike' })
        ])
      );

      var note = overloaded
        ? "Traffic exceeded provisioned capacity! Turn on both Scheduled Pre-Warming (for business hours) and Reactive HPA (for sudden promos)."
        : state.promo
        ? "Reserved capacity covers the overnight baseline, scheduled pre-warming handles 08h\u201318h, and reactive HPA absorbs the 14h promo burst."
        : "Predictable 08h\u201318h business hours are pre-warmed cleanly while off-peak hours stay lean on Reserved Instances.";

      root.appendChild(el("div", { className: "sim-note", text: note }));
    }

    render();
  }

  function getMkdocsTheme() {
    var scheme = document.body && document.body.getAttribute("data-md-color-scheme");
    return scheme === "slate" ? "dark" : "light";
  }

  function pushThemeToFrames() {
    var theme = getMkdocsTheme();
    document.querySelectorAll("iframe.diagram-frame").forEach(function (frame) {
      try {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: "set-theme", theme: theme }, "*");
        }
      } catch (e) {}
    });
  }

  function bindDiagramFrames() {
    document.querySelectorAll("iframe.diagram-frame").forEach(function (frame) {
      if (!frame.dataset.themeBound) {
        frame.dataset.themeBound = "1";
        frame.addEventListener("load", function () {
          pushThemeToFrames();
          try {
            if (frame.contentWindow) {
              frame.contentWindow.postMessage({ type: "request-height" }, "*");
            }
          } catch (e) {}
        });
      }
      try {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: "request-height" }, "*");
        }
      } catch (e) {}
    });
    pushThemeToFrames();
  }

  if (!window.__diagramFrameListenersAdded) {
    window.__diagramFrameListenersAdded = true;
    window.addEventListener("message", function (e) {
      if (!e.data || e.data.type !== "diagram-height" || !e.data.height) return;
      var nextH = Math.ceil(Number(e.data.height));
      if (!nextH || nextH < 100) return;
      document.querySelectorAll("iframe.diagram-frame").forEach(function (frame) {
        if (frame.contentWindow === e.source) {
          frame.style.height = nextH + "px";
        }
      });
    });
    if (typeof MutationObserver === "function" && document.body) {
      new MutationObserver(pushThemeToFrames).observe(document.body, {
        attributes: true,
        attributeFilter: ["data-md-color-scheme"]
      });
    }
  }

  function mountAll() {
    injectStyles();
    bindDiagramFrames();
    var map = {
      "cpu-mem-sim": initCpuMemSim,
      "lb-imbalance-sim": initLbImbalanceSim,
      "k8s-db-sim": initK8sDbSim,
      "k8s-pod-sim": initK8sPodSim,
      "hybrid-scale-sim": initHybridScaleSim
    };
    document.querySelectorAll("[data-sim]").forEach(function (node) {
      if (node.dataset.simMounted) return;
      var fn = map[node.dataset.sim];
      if (fn) {
        node.dataset.simMounted = "1";
        fn(node);
      }
    });
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(mountAll);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
})();
