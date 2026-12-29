# The Daily System Design Interview

A structured, growing handbook of real-world system design revision notes, scaling scenarios, and evolutionary architecture blueprints. Use the **color-coded, expandable left sidebar** to browse topics or press `/` to search instantly.

## Quick Revision Paths

<div class="grid cards" markdown>

-   :material-cube-outline:{ .lg .middle } **Architecture Patterns**

    ---

    Core trade-offs and interactive guides—covering **Microservices**, **Bulkhead & Strangler Fig**, and **Saga & Transactional Outbox**.

    [:octicons-arrow-right-24: Open Microservices Intro](architecture-patterns/microservices-intro.md)

-   :material-chart-line:{ .lg .middle } **Scaling Scenarios (Q1–Q5)**

    ---

    High CPU/low memory, load balancer imbalance, Kubernetes DB connection storms, Pods, and hybrid scaling.

    [:octicons-arrow-right-24: Browse Scenarios](scaling-scenarios/high-cpu-low-memory.md)

-   :material-sitemap:{ .lg .middle } **10K → 100M Blueprint**

    ---

    End-to-end 5-stage evolution covering capacity formulas, scaling thresholds, sharding, cells, and FinOps.

    [:octicons-arrow-right-24: Open Blueprint](platform-10k-to-100m/overview.md)

-   :material-github:{ .lg .middle } **Hosting & CI/CD**

    ---

    Automated `mkdocs build --strict` validation and GitHub Pages deployment via GitHub Actions.

    [:octicons-arrow-right-24: View Setup Guide](hosting/github-pages-ci.md)

</div>

## All Current Topics

| Section | Page | Core Takeaway |
| :--- | :--- | :--- |
| **Architecture Patterns** | [Microservices Intro](architecture-patterns/microservices-intro.md) | Start with a modular monolith; distribute only when scale, team, or isolation justifies the 5 costs. |
| **Architecture Patterns** | [Scaling a Hot Monolith Module](architecture-patterns/scaling-hot-monolith-module.md) | Isolate a hot reporting module using the Bulkhead Pattern (pools, replicas, queues) and Strangler Fig extraction. |
| **Architecture Patterns** | [Distributed Data Consistency (Saga & Outbox)](architecture-patterns/distributed-data-consistency.md) | Maintain consistency across microservices without 2PC using Sagas, Transactional Outbox + CDC, and Idempotent Consumers. |
| **Architecture Patterns** | [Preventing Cascading Failures](architecture-patterns/preventing-cascading-failures.md) | Stop one slow service from crashing checkout using Timeouts, Circuit Breakers, Bulkheads, Fallbacks, and Async Queues. |
| **Scaling Scenarios** | [90% CPU / 30% Memory](scaling-scenarios/high-cpu-low-memory.md) | Scale horizontally with compute-optimized nodes after ruling out bugs and single-core locks. |
| **Scaling Scenarios** | [Load Balancer Imbalance](scaling-scenarios/load-balancer-imbalance.md) | Compare LB metrics vs. access logs; fix sticky sessions, L4 pipes, or uneven AZ splits. |
| **Scaling Scenarios** | [5 → 50 K8s Pods Crash DB](scaling-scenarios/k8s-db-connection-storm.md) | Decouple pods from DB connections with a transaction-mode pooler, HPA caps, caching, and queues. |
| **Scaling Scenarios** | [Why Kubernetes Pods](scaling-scenarios/why-k8s-pods.md) | Pods wrap containers with shared networking/storage for scaling, healing, and rolling updates. |
| **Scaling Scenarios** | [Hybrid Scaling Strategy](scaling-scenarios/hybrid-scaling-strategy.md) | Layer capacity planning, vertical right-sizing, scheduled pre-warming, and reactive HPA. |
| **10K → 100M Blueprint** | [5-Stage Evolution Overview](platform-10k-to-100m/overview.md) | Evolve from monolith → cache/replica → pooler/queue → shards → multi-region cells. |
