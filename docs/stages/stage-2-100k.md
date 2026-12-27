# Stage 2 · 100K Users (Read-Offloaded Fleet)

| Metric | Value |
| :--- | :--- |
| **Registered Users** | 100,000 |
| **DAU (20%)** | 20,000 |
| **Peak QPS (3×)** | ~120 req/s (96 reads / 24 writes) |
| **Annual Storage (2× Rep)** | ~365 GB |
| **Target Footprint** | 4–12 HPA pods + Redis + 1–2 Read Replicas |

## Topology & Compute

Introduce Kubernetes **Horizontal Pod Autoscaling (HPA)** across 4–12 stateless pods with scheduled pre-warming 15–30 minutes before business hours. Route traffic with an **L7 Load Balancer** using least-outstanding-requests routing.

## Data & Caching

- **Managed Redis cache:** Implement cache-aside with jittered TTLs to absorb **80%+ of repetitive reads**.
- **Read Replicas:** Attach 1–2 database read replicas for reporting, filters, and read-heavy endpoints.

```mermaid
flowchart LR
    LB["L7 Load Balancer"] --> P["Stateless K8s Pods<br/>(HPA 4–12)"]
    P --> R[("Redis Cache<br/>80%+ hit rate")]
    P --> W[("Primary DB<br/>Writes only")]
    P --> RR[("Read Replicas<br/>Heavy reads")]
```

## Failure Mode Solved

Prevents read queries from starving transactional writes and eliminates single-instance CPU/memory bottlenecks during business-hour peaks.

## Deliberately Deferred

- Database sharding
- Multi-region active-active writes
- Microservice sprawl (keep one codebase and one primary write database)

!!! success "Exit Trigger to Stage 3 (1M Users)"
    Move to Stage 3 when active DB connections cross **70%** of `max_connections` during pod scale-ups, static media dominates egress bills, or synchronous background work stalls user request threads.
