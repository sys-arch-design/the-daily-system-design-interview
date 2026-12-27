# FinOps & Scaling Guardrails

Overprovisioning happens when teams size static infrastructure for rare promotional peaks. Layer capacity planning, vertical right-sizing, and horizontal autoscaling so every traffic band runs on the cheapest pricing model that satisfies its reliability target.

## Capacity Band Allocation

| Traffic Band | Share of Peak | Scaling Mechanism | Optimal Cloud Pricing Model |
| :--- | ---: | :--- | :--- |
| **Off-Peak Night Baseline** | 25% | Fixed reserved floor | 1–3 yr Reserved Instances / Savings Plans (30–50% cheaper) |
| **Predictable Business Hours** | 35% | Scheduled pre-warm (15–30 min early) | On-Demand or short-term commitments (zero cold-start lag) |
| **Unpredictable Promo Spikes** | 40% | Reactive HPA + DB connection cap | On-Demand / Spot instances (scales back down automatically) |

## Build Early vs. Defer

| Discipline | Build Early (Cheap Insurance) | Defer Until Triggered | FinOps Metric to Track |
| :--- | :--- | :--- | :--- |
| **Application Tier** | Stateless pods, health probes, structured logs, clean module seams | Microservice meshes, multi-cluster federation, custom schedulers | Cost per 1M API requests |
| **Database Tier** | Clean primary keys, indexed queries, automated backups, pool limits | Manual sharding, active-active multi-region writes, custom proxies | Cost per 1M transactions & idle IOPS % |
| **Storage & Edge** | Object storage for blobs, cache-control headers, lifecycle TTLs | Multi-CDN steering, custom edge compute workers | CDN cache offload ratio & GB egress/DAU |
| **Scaling & Ops** | VPA recommendations, HPA caps, quarterly 2× load tests | 24/7 capacity war rooms, bespoke autoscalers | Off-peak CPU utilization (`> 35%` floor) |

## Operational Rules

- **Never pair VPA and HPA on the same CPU metric:** Run Kubernetes Vertical Pod Autoscaler in recommendation mode (`Off`) to right-size requests offline while HPA scales replica counts dynamically.
- **Scale up fast, scale down slowly:** Use conservative HPA targets (55–65% CPU) plus low-priority cluster over-provisioning pods for instant promo scheduling, and set a **5–15 minute scale-down stabilization window**.
- **Protect the ceiling with graceful degradation:** Pair `maxReplicas` with edge rate limiting (`429 Too Many Requests`), stale-while-revalidate caching, and async write queues so a 10× viral spike degrades cleanly instead of cascading into a database outage.
