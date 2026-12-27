# Stage 3 · 1M Users (Edge, Pooler & Async)

| Metric | Value |
| :--- | :--- |
| **Registered Users** | 1,000,000 |
| **DAU (20%)** | 200,000 |
| **Peak QPS (3×)** | ~1,200 req/s (960 reads / 240 writes) |
| **Annual Storage (2× Rep)** | ~3.6 TB |
| **Target Footprint** | Global CDN + HPA + DB Pooler + Async Queue |

## Topology & Edge

Place a **global CDN** in front of static assets, media, and cacheable public `GET` responses. Run Kubernetes HPA with rate-limited `scaleUp` policies and low-priority pause pods (cluster over-provisioning) so sudden promo-spike pods schedule in seconds.

## Connection Pooling & Async Writes

- **Transaction-mode DB pooler:** Deploy **PgBouncer** or **Amazon RDS Proxy** so 50+ app pods multiplex cleanly onto a fixed ceiling of 60–100 real database connections.
- **Async write queue:** Move non-blocking work (notifications, analytics, webhooks, exports) onto SQS or RabbitMQ drained by fixed-concurrency workers.

```mermaid
flowchart LR
    CDN["Global CDN + L7 LB"] --> P["K8s Pods<br/>(Scheduled + HPA)"]
    P --> Pool["DB Connection Pooler<br/>(Fixed ceiling)"]
    Pool --> DB[("Primary DB + Replicas")]
    P --> Q["Async Queue<br/>(SQS / RabbitMQ)"]
    Q --> W["Worker Pool<br/>(Steady drain)"]
    W --> DB
```

## Failure Mode Solved

Eliminates Kubernetes-to-database connection storms during traffic spikes and shields the primary DB from bursty write queues.

## Deliberately Deferred

Avoid full microservices sprawl; extract at most 1–2 resource-skewed workers (such as media transcoding or ML inference) while keeping core transactional domains together.

!!! success "Exit Trigger to Stage 4 (10M Users)"
    Move to Stage 4 when primary DB write IOPS or CPU exceeds **70%** on the largest practical vertical instance, core tables cross **100M+ rows**, or independent teams block each other's deployments.
