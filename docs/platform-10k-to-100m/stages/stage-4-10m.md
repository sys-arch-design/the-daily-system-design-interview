# Stage 4 · 10M Users (Sharded Services)

| Metric | Value |
| :--- | :--- |
| **Registered Users** | 10,000,000 |
| **DAU (20%)** | 2,000,000 |
| **Peak QPS (3×)** | ~12,000 req/s (9.6K reads / 2.4K writes) |
| **Annual Storage (2× Rep)** | ~36 TB |
| **Target Footprint** | API Gateway + Domain Services + DB Shards + Search/OLAP |

## Service Decomposition

Extract high-scale or high-churn domains (identity, feed, checkout, notifications) along the modular seams established in Stage 1. Add an **API Gateway** at the edge for per-tenant rate limiting, circuit breaking, and auth offload.

## Sharding & Specialized Stores

- **Horizontal DB sharding:** Partition write-heavy tables (typically by `tenant_id` or `user_id`) across `N` independent database clusters.
- **Specialized read engines:** Offload full-text search to OpenSearch/Elasticsearch and analytical queries to an OLAP warehouse so reporting never competes with OLTP shards.

```mermaid
flowchart LR
    GW["API Gateway + CDN"] --> SVC["Domain Services<br/>(Independent HPA)"]
    GW --> EVT["Event Stream<br/>(Kafka)"]
    SVC --> SH[("DB Shards 1..N")]
    SVC --> RC[("Redis Cluster")]
    EVT --> OLAP[("Search / OLAP")]
```

## Failure Mode Solved

Breaks the single-node primary write ceiling, isolates noisy-neighbor domains, and allows each service to scale on its own CPU, memory, or queue-depth profile.

## Deliberately Deferred

Keep primary write authority within one home region (with warm disaster-recovery failover) until global latency or data-residency laws mandate active-active multi-region writes.

!!! success "Exit Trigger to Stage 5 (100M Users)"
    Move to Stage 5 when cross-continent round-trip latency breaches regional SLOs (**> 250 ms**), data-residency compliance mandates local storage, or a single-region blast radius is unacceptable.
