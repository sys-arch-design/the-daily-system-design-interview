# Stage 5 · 100M Users (Multi-Region Cells)

| Metric | Value |
| :--- | :--- |
| **Registered Users** | 100,000,000 |
| **DAU (20%)** | 20,000,000 |
| **Peak QPS (3×)** | ~120,000 req/s (96K reads / 24K writes) |
| **Annual Storage (2× Rep)** | ~365 TB |
| **Target Footprint** | GeoDNS + Global CDN + Regional Cellular Stacks |

## Cellular Architecture Blueprint

![100M-user multi-region cellular architecture diagram](../../assets/cellular-architecture-100m.png)

## Cellular Topology

Deploy self-contained regional cells (**US**, **EU**, **APAC**), each containing its own API Gateway, Kubernetes cluster, Redis cluster, DB connection pooler, and sharded databases serving a bounded partition of users (for example, 5–10M users per cell).

## Global Routing & Async Sync

- **GeoDNS / Anycast routing:** Sends users to their nearest healthy cell for sub-50 ms edge latency.
- **Global Event Bus:** Synchronizes cross-region metadata asynchronously (Kafka MirrorMaker / Pub/Sub) with idempotent consumers and clear conflict-resolution rules.

## Failure Mode Solved

Caps the blast radius of any bad deploy, database outage, or cloud-region failure to a single cell while maintaining global low latency and regulatory data residency.

## Continuous Optimization

- Scale horizontally by stamping out identical, pre-tested cells rather than growing any single cluster indefinitely.
- Run scheduled game-day cell failovers and track **unit cost per 1M requests**.
- Archive cold data (`> 90 days`) to low-cost object storage tiers automatically.
