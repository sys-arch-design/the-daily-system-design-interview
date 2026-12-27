# Scaling Thresholds & Migration Triggers

Reactive scaling handles short-term traffic waves, while structural bottlenecks require early warning. Validate every ceiling quarterly with load tests at **2×–3× current peak traffic**.

## Leading Saturation Matrix

| Subsystem | Leading Metric | Action Threshold | Immediate Automated Relief | Structural Migration |
| :--- | :--- | :--- | :--- | :--- |
| **App Compute** | Pod CPU & p95 latency | `> 65%` CPU / SLO | HPA adds stateless pods; scheduled pre-warm | Profile hot code; shift to compute-optimized nodes |
| **DB Reads** | Primary read CPU & IOPS | `> 65%` sustained | Increase cache TTL; scale read replicas | Add Redis cache-aside layer + read/write split |
| **DB Connections** | Active vs. `max_connections` | `> 70%` ceiling | HPA caps at `maxReplicas`; shed edge load | Deploy PgBouncer / RDS Proxy in transaction mode |
| **DB Writes** | Primary write IOPS / table size | `> 70%` max node | Rate-limit non-critical APIs; buffer to queue | Vertical DB upgrade, then horizontal sharding |
| **Cache Tier** | Hit ratio & eviction rate | `< 80%` hit rate | Request coalescing to block stampedes | Scale Redis cluster; tune eviction & TTLs |
| **Async Queues** | Oldest message age (lag) | `> 2×` SLO budget | KEDA scales worker pool on queue depth | Partition topics; separate priority queues |
| **Global Network** | Cross-region RTT / egress | `> 250 ms` p95 | Push cacheable responses to CDN edge | Deploy regional cellular stack behind GeoDNS |

## The 2× Lead-Time Rule

!!! tip "When to Start Building the Next Tier"
    If database sharding requires **4 months** of engineering and migration work, start execution when write IOPS are projected to cross 70% within **8 months**—never on Day 1, and never after an outage has already begun.
