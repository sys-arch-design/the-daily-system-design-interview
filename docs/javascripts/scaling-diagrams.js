(function () {
  "use strict";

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

  /* =========================================================
     1. High CPU (90%) / Low Memory (30%) Simulator
     ========================================================= */
  function initCpuMemSim(root) {
    var state = { mode: "current", spike: false };

    var presets = {
      current: {
        title: "Current: 1 General-Purpose Node (8 vCPU / 32 GB)",
        nodes: [{ name: "App-1", cpu: 90, mem: 30 }],
        latency: "420 ms",
        status: ["CPU Saturated", "err"],
        ha: "Single Point of Failure",
        note: "CPU is pinned at 90% while 70% of RAM sits idle. Any traffic burst causes 5xx timeouts."
      },
      vertical: {
        title: "Vertical Scale: 1 Larger Node (16 vCPU / 64 GB)",
        nodes: [{ name: "App-1 (2x)", cpu: 45, mem: 15 }],
        latency: "95 ms",
        status: ["Fast Stopgap", "warn"],
        ha: "Single Point of Failure",
        note: "Halves CPU quickly with zero code changes, but wastes 85% of RAM and keeps a single point of failure."
      },
      horizontal: {
        title: "Horizontal Scale: 3 Compute-Optimized Nodes (4 vCPU / 8 GB each)",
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

    function render() {
      root.innerHTML = "";
      var p = presets[state.mode];
      var mult = state.spike ? 1.45 : 1;

      var header = el("div", { className: "sim-header" }, [
        el("div", { className: "sim-title", text: "Interactive Simulator: Vertical vs. Horizontal Scaling" }),
        el("span", {
          className: badgeClass(state.spike && state.mode === "current" ? "err" : p.status[1]),
          text: state.spike && state.mode === "current" ? "503 Overloaded!" : p.status[0]
        })
      ]);

      var controls = el("div", { className: "sim-controls" }, [
        makeBtn("Current (1 Node)", state.mode === "current", function () { state.mode = "current"; render(); }),
        makeBtn("Scale Vertically", state.mode === "vertical", function () { state.mode = "vertical"; render(); }),
        makeBtn("Scale Horizontally (Compute)", state.mode === "horizontal", function () { state.mode = "horizontal"; render(); }),
        makeBtn(state.spike ? "Stop +45% Spike" : "Simulate +45% Spike", state.spike, function () { state.spike = !state.spike; render(); }, "sim-btn--accent")
      ]);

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

      var stats = el("div", { className: "sim-stats" }, [
        el("div", { className: "sim-stat", html: "<span>Topology</span><strong>" + p.title + "</strong>" }),
        el("div", { className: "sim-stat", html: "<span>p99 Latency</span><strong>" + p99 + "</strong>" }),
        el("div", { className: "sim-stat", html: "<span>Availability</span><strong>" + p.ha + "</strong>" })
      ]);

      root.appendChild(header);
      root.appendChild(controls);
      root.appendChild(grid);
      root.appendChild(stats);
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
        lb: "L7 Load Balancer (Cookie Affinity ON)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 68, conns: 65, az: "AZ-A" },
          { name: "App-2 (AZ-A)", rps: 11, conns: 12, az: "AZ-A" },
          { name: "App-3 (AZ-B)", rps: 10, conns: 11, az: "AZ-B" },
          { name: "App-4 (AZ-B)", rps: 11, conns: 12, az: "AZ-B" }
        ],
        clue: "Clue: A few whale clients / corporate NAT IPs are pinned to App-1 via session cookies.",
        fix: "Fix: Move session state to Redis and disable sticky sessions."
      },
      l4: {
        badge: ["Skewed (L4 HTTP/2 Pinning)", "warn"],
        lb: "L4 Load Balancer (TCP Connection Level)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 62, conns: 25, az: "AZ-A" },
          { name: "App-2 (AZ-A)", rps: 13, conns: 25, az: "AZ-A" },
          { name: "App-3 (AZ-B)", rps: 12, conns: 25, az: "AZ-B" },
          { name: "App-4 (AZ-B)", rps: 13, conns: 25, az: "AZ-B" }
        ],
        clue: "Clue: All 4 nodes have 25% of TCP connections, but App-1 handles 62% of multiplexed HTTP/2 / gRPC requests.",
        fix: "Fix: Upgrade to an L7 load balancer or enforce max connection age so clients reconnect."
      },
      az: {
        badge: ["Skewed (Uneven AZ Split)", "warn"],
        lb: "LB (Cross-Zone Balancing OFF)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 50, conns: 50, az: "AZ-A (50%)" },
          { name: "App-2 (AZ-B)", rps: 17, conns: 17, az: "AZ-B" },
          { name: "App-3 (AZ-B)", rps: 17, conns: 17, az: "AZ-B" },
          { name: "App-4 (AZ-B)", rps: 16, conns: 16, az: "AZ-B" }
        ],
        clue: "Clue: AZ-A has 1 node taking 50% of DNS traffic, while AZ-B splits its 50% across 3 nodes (~17% each).",
        fix: "Fix: Enable cross-zone load balancing or spread instances evenly (2 per AZ)."
      },
      fixed: {
        badge: ["Balanced (Fixed)", "ok"],
        lb: "L7 Load Balancer (Least Outstanding Requests + Cross-Zone)",
        nodes: [
          { name: "App-1 (AZ-A)", rps: 25, conns: 25, az: "AZ-A" },
          { name: "App-2 (AZ-A)", rps: 25, conns: 25, az: "AZ-A" },
          { name: "App-3 (AZ-B)", rps: 25, conns: 25, az: "AZ-B" },
          { name: "App-4 (AZ-B)", rps: 25, conns: 25, az: "AZ-B" }
        ],
        clue: "Clue: Stateless Redis sessions + L7 request-level routing + even AZ placement.",
        fix: "Result: Traffic, active connections, and p95 latency stay evenly distributed across all 4 targets."
      }
    };

    function render() {
      root.innerHTML = "";
      var s = scenarios[state.scenario];

      root.appendChild(
        el("div", { className: "sim-header" }, [
          el("div", { className: "sim-title", text: "Interactive Diagnostic: Why 1 of 4 Instances Runs Hot" }),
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

      root.appendChild(el("div", { className: "sim-banner", text: "Clients  \u2192  " + s.lb }));

      var grid = el("div", { className: "sim-nodes sim-nodes--4" });
      s.nodes.forEach(function (n) {
        var hot = n.rps >= 45;
        grid.appendChild(
          el("div", { className: "sim-node" + (hot ? " sim-node--hot" : "") }, [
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
        type: "range",
        min: "5",
        max: "50",
        step: "1",
        value: String(state.pods),
        className: "sim-range"
      });
      slider.addEventListener("input", function (e) {
        stopAnim();
        state.pods = parseInt(e.target.value, 10);
        render();
      });

      var controls = el("div", { className: "sim-controls" }, [
        makeBtn(state.pooler ? "PgBouncer Pooler: ON" : "PgBouncer Pooler: OFF", state.pooler, function () {
          state.pooler = !state.pooler;
          render();
        }, state.pooler ? "sim-btn--ok" : ""),
        makeBtn(state.timer ? "Stop Spike" : "Auto-Simulate 5 \u2192 50 Spike", !!state.timer, function () {
          if (state.timer) {
            stopAnim();
            render();
            return;
          }
          state.pods = 5;
          render();
          state.timer = setInterval(function () {
            if (state.pods >= 50) {
              stopAnim();
              render();
              return;
            }
            state.pods += 3;
            if (state.pods > 50) state.pods = 50;
            render();
          }, 220);
        }, "sim-btn--accent")
      ]);

      var sliderRow = el("div", { className: "sim-slider-row" }, [
        el("label", { html: "Active Kubernetes Pods: <strong>" + state.pods + "</strong> (" + perPod + " conns/pod)" }),
        slider
      ]);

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

      root.appendChild(controls);
      root.appendChild(sliderRow);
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
            if (state.pods.length >= 6) {
              state.log = "Reached demo cap of 6 Pods.";
              render();
              return;
            }
            var node = state.pods.length % 2 === 0 ? "Node-A" : "Node-B";
            var ver = state.pods[0] ? state.pods[0].ver : "v1";
            state.pods.push({ id: state.nextId++, ver: ver, status: "Running", node: node });
            state.log = "Scaled horizontally to " + state.pods.length + " Pods across worker nodes.";
            render();
          }),
          makeBtn("Scale Down (-1 Pod)", false, function () {
            if (state.pods.length <= 1) {
              state.log = "Keeping at least 1 Pod running for availability.";
              render();
              return;
            }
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
      if (state.promo) demand[5] = 98; // 14h flash promo spike

      var cap = demand.map(function (d, i) {
        var base = 30; // Reserved baseline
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
              el("div", {
                className: "sim-bar sim-bar--cap",
                style: "height:" + c + "%;",
                title: "Provisioned Capacity: " + c + "%"
              }),
              el("div", {
                className: "sim-bar " + (breach ? "sim-bar--err" : "sim-bar--dem"),
                style: "height:" + d + "%;",
                title: "Live Demand: " + d + "%"
              })
            ]),
            el("div", { className: "sim-col__lbl", text: h })
          ])
        );
      });

      var legend = el("div", { className: "sim-legend" }, [
        el("span", { html: '<i class="sim-dot sim-dot--cap"></i> Provisioned Capacity' }),
        el("span", { html: '<i class="sim-dot sim-dot--dem"></i> Live Traffic Demand' }),
        el("span", { html: '<i class="sim-dot sim-dot--err"></i> Unserved / Throttled Spike' })
      ]);

      var note = overloaded
        ? "Traffic exceeded provisioned capacity! Turn on both Scheduled Pre-Warming (for business hours) and Reactive HPA (for sudden promos)."
        : state.promo
        ? "Reserved capacity covers the overnight baseline, scheduled pre-warming handles 08h\u201318h, and reactive HPA absorbs the 14h promo burst."
        : "Predictable 08h\u201318h business hours are pre-warmed cleanly while off-peak hours stay lean on Reserved Instances.";

      root.appendChild(bars);
      root.appendChild(legend);
      root.appendChild(el("div", { className: "sim-note", text: note }));
    }

    render();
  }

  function makeBtn(label, active, onClick, extraCls) {
    return el("button", {
      type: "button",
      className: "sim-btn" + (active ? " sim-btn--active" : "") + (extraCls ? " " + extraCls : ""),
      text: label,
      onClick: onClick
    });
  }

  function mountAll() {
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
