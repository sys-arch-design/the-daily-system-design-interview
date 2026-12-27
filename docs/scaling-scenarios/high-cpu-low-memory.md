# High CPU (90%) with Low Memory (30%)

**Question:** Your application server has 90% CPU utilization, but only 30% memory usage. Would you scale vertically or horizontally? What additional measurements would influence your decision?
{: .question-text }

<div class="sim-card" data-sim="cpu-mem-sim"></div>

## Short Answer

**Scale horizontally** as the default choice—ideally using **compute-optimized instances**—once you confirm the CPU load comes from legitimate traffic rather than a code bug. Because memory is only at 30%, your current servers are over-provisioned on RAM relative to CPU. Adding smaller, compute-heavy nodes behind a load balancer fixes the CPU bottleneck, avoids paying for idle memory, and adds fault tolerance.

**Scale vertically** (or move to faster single-core compute instances) if the application is **stateful**, depends on **single-threaded execution**, or needs an **immediate short-term stopgap** while investigating the root cause.

## When Each Approach Fits Best

| Factor | Favor Horizontal Scaling | Favor Vertical Scaling |
| :--- | :--- | :--- |
| **Architecture** | Stateless app servers behind a load balancer | Stateful monolith, local locks, or sticky sessions |
| **Workload** | Many independent concurrent requests | Single-threaded or high single-core clock dependency |
| **Traffic Pattern** | Spiky or seasonal (benefits from autoscaling) | Steady, predictable baseline load |
| **Availability Goal** | High availability and zero-downtime scaling | Fast, temporary relief with minimal architecture change |

## Additional Measurements to Check

### 1. CPU Breakdown & Core Distribution
- **User vs. system vs. steal time:** High user CPU points to app logic, encryption, or serialization. High kernel (system) CPU suggests context-switching or interrupt overhead. High **CPU steal time** indicates noisy neighbors on shared cloud hardware.
- **Per-core utilization & run queue:** All cores near 90% means the workload parallelizes well. One core pinned at 100% while others sit idle signals a single-threaded bottleneck.
- **Application profiling:** Capture a **flame graph** before scaling—regex backtracking, tight loops, or heavy JSON parsing are cheaper to fix in code than to scale.
- **Garbage collection (GC) overhead:** Low total memory does not rule out GC thrashing caused by tight heap caps or short-lived object churn.

### 2. User Impact & Traffic Shape
- **Latency percentiles (p50, p95, p99) & error rates:** If latency stays inside your SLO, 90% CPU may simply be efficient utilization. Rising p99 latency, queues, or `5xx` timeouts confirm saturation.
- **Traffic trend:** Brief spikes and daily peaks favor horizontal autoscaling over permanently larger instances.

### 3. Downstream & Network Bottlenecks
- **Database and cache headroom:** Adding app servers multiplies downstream concurrency and query volume. Check DB CPU, connection saturation, and locks first.
- **TLS & compression overhead:** Offloading TLS termination and response compression to a load balancer or CDN often reduces app CPU without adding servers.
