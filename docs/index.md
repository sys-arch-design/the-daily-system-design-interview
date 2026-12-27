# The Daily System Design Interview

A structured, growing handbook of real-world system design questions, trade-offs, and production architecture patterns.

## Scaling Scenarios (Q&A Series)

| # | Question | Core Takeaway |
| :-: | :--- | :--- |
| 1 | [90% CPU / 30% Memory: Vertical or Horizontal?](scaling-scenarios/high-cpu-low-memory.md) | Scale horizontally with compute-optimized nodes after ruling out code bugs and single-core locks. |
| 2 | [1 of 4 Instances Gets More Traffic](scaling-scenarios/load-balancer-imbalance.md) | Compare LB metrics vs. access logs; look for sticky sessions, L4 long-lived pipes, or uneven AZ splits. |
| 3 | [5 → 50 K8s Pods Crash the Database](scaling-scenarios/k8s-db-connection-storm.md) | Decouple pods from DB connections with a transaction-mode pooler, HPA caps, caching, and queues. |
| 4 | [Why Use Kubernetes Pods for Applications?](scaling-scenarios/why-k8s-pods.md) | Pods wrap containers with shared networking/storage, enabling scaling, self-healing, and rolling updates. |
| 5 | [Business-Hour Peaks + Promo Spikes](scaling-scenarios/hybrid-scaling-strategy.md) | Layer capacity planning, vertical right-sizing, scheduled pre-warming, and reactive HPA. |

## Limitations of Microservices

| # | Question | Core Takeaway |
| :-: | :--- | :--- |
| 1 | [Scaling One Heavy Module in a Monolith](limitations-of-microservices/monolith-reporting-scaling.md) | Isolate reporting via a dedicated app pool, L7 path routing, read replicas, caching, and async export queues before splitting into microservices. |

## 10K → 100M Platform Blueprint

Start with the [5-Stage Evolution Overview](platform-10k-to-100m/overview.md), review the [Capacity Estimation Model](platform-10k-to-100m/capacity-model.md), and inspect every stage from [10K users](platform-10k-to-100m/stages/stage-1-10k.md) up to [100M multi-region cells](platform-10k-to-100m/stages/stage-5-100m.md).
