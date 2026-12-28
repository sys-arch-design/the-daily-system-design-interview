# Day 8 · Microservices Intro: Why Not Use Them Everywhere?

*Revision summary based on **Day 8 — The Daily System Design Interview** (The Architect's Notebook, Dec 06, 2026).*

## 1. The Interview Question

> Microservices offer independent deployment, scalability, and technology flexibility. **Why shouldn't we use microservices for every application?** When would you choose a monolith instead?

!!! info "What the Interviewer Is Looking For"
    Interviewers want to see whether you understand **architectural trade-offs**—distinguishing a genuine business or technical need for microservices from adopting them just because they are popular. A strong architect solves the problem without introducing unnecessary complexity.

---

## 2. Monolith vs. Microservices at a Glance

- **Monolithic Architecture:** Built and deployed as **one unit**. Modules can still be logically separated, but they share a deployment boundary and usually a runtime.
- **Microservices Architecture:** Split into **independently deployable services**. Each service owns a specific business capability and talks to other services over network boundaries.

```mermaid
flowchart LR
    subgraph Mono["Modular Monolith (1 Deployable Unit)"]
        M1["User"] --- M2["Catalog"]
        M2 --- M3["Cart & Order"]
        M3 --- M4["Payment"]
    end

    subgraph Micro["Microservices (Network Boundaries)"]
        GW["API Gateway"] --> S1["User Service"]
        GW --> S2["Catalog Service"]
        GW --> S3["Order Service"]
        GW --> S4["Payment Service"]
        S3 -.->|Network call| S4
    end
```

### Real Advantages of Microservices
- Independent deployment and release cycles
- Independent scaling of individual hot services
- Clear ownership across multiple engineering teams
- Technology flexibility where justified (e.g., SQL + NoSQL mix)
- Better fault isolation—**when designed correctly**

---

## 3. Why Microservices Make Things Harder (5 Costs)

| Cost Area | Monolith | Microservices |
| :--- | :--- | :--- |
| **1. Network Communication** | Fast, reliable in-process function call | HTTP or message-based network call introducing latency, timeouts, retries, and partial failures |
| **2. Distributed Data Management** | Shared database and single ACID transaction | Each service owns its data; multi-step flows need eventual consistency or a **Saga pattern** |
| **3. Operational Complexity** | Deploy, monitor, and secure one application | Service discovery, centralized logging, distributed tracing, secrets, CI/CD, and automation for dozens of services |
| **4. Testing & Debugging** | Test in a single process; debug a stack trace | Integration tests span multiple services, DBs, and brokers; debugging across 5 services is far harder |
| **5. Cost** | Lower infrastructure and engineering overhead | Separate runtime resources, pipelines, monitoring, and team ownership per service |

---

## 4. Real-World Example: E-Commerce Checkout

Suppose a startup builds its first e-commerce app with five capabilities: **customer management**, **product catalog**, **shopping cart**, **orders**, and **payments**.

- **Microservices on Day 1:** A simple checkout now requires `Order → Payment → External Gateway`, plus inventory lookups, async messaging, retries, timeouts, and compensation logic across multiple network boundaries.
- **Modular Monolith on Day 1:** Keep business capabilities cleanly separated into well-defined internal modules, but deploy them together. As the business grows, extract specific services only where independent scaling, deployment, team ownership, or fault isolation creates measurable value.

---

## 5. Common Interview Mistakes

??? warning "Click to review the 2 most common pitfalls"
    1. **Claiming microservices are required for horizontal scaling:** A monolith can also scale horizontally by running multiple identical instances behind a load balancer.
    2. **Assuming microservices automatically improve fault isolation:** A poorly designed microservices setup can trigger **cascading failures**, where one slow or unavailable dependency drags down the entire app.

    *Microservices make independent scaling and deployment possible—they do not guarantee reliability or scalability.*

---

## 6. Practical Decision Framework

Before splitting a system into microservices, evaluate these five signals:

| Dimension | Question to Ask | Lean Monolith | Lean Microservices |
| :--- | :--- | :--- | :--- |
| **Team Size** | Do you have multiple independent teams? | Small, cohesive team | 40+ devs / parallel teams |
| **Scale & Growth** | Do different parts need to scale differently? | Uniform traffic profile | One hot module dominates load |
| **Business Complexity** | Are domains large and clearly separable? | Early / evolving boundaries | Mature, well-understood domains |
| **Operational Maturity** | Do you have CI/CD, tracing, and on-call? | Limited DevOps bandwidth | Strong platform engineering |
| **Time to Market** | Do you need a quick, simple start? | Rapid MVP / iteration | Long-term multi-team velocity |

!!! success "Architect's Takeaway"
    **Start simple. Design clear boundaries. Distribute only when the problem demands it.**
    A modular monolith is *not* a failed microservices architecture—it is a deliberate, scalable starting point. Never distribute an application before you understand how its business capabilities separate.

---

## 7. Architect's Challenge — 5 Self-Test Questions

Use these five follow-up questions from Day 8 to test your interview readiness:

??? question "1. One hot module in a 10-module monolith"
    **Prompt:** Your monolithic application has 10 modules, but only the **reporting module** experiences heavy traffic. How would you scale it without immediately splitting the entire application?

    **Revision hint:** Start by offloading reporting reads to a **read replica**, adding caching or pre-aggregated views, running a dedicated worker/deployment pool routed only to reporting endpoints, or extracting just that single hot module if isolation is required.

??? question "2. Consistency across two microservices"
    **Prompt:** Two microservices need to update related business data. How would you maintain consistency without a distributed database transaction?

    **Revision hint:** Use **eventual consistency** with the **Saga pattern** (orchestration or choreography), idempotent consumers, the **transactional outbox** pattern, and compensating actions on failure.

??? question "3. Preventing cascading failures in a 5-service checkout"
    **Prompt:** Your checkout flow depends on five services. One service becomes slow, causing request queues to grow across the system. How would you prevent cascading failures?

    **Revision hint:** Apply strict **timeouts**, **circuit breakers**, **bulkheads** (isolated thread/connection pools), bounded retries with **exponential backoff and jitter**, and graceful degradation/load shedding.

??? question "4. Signals at 40 developers"
    **Prompt:** Your engineering organization has 40 developers working across multiple teams. What architectural and organizational signals would justify moving from a modular monolith to microservices?

    **Revision hint:** Frequent merge/release conflicts, unrelated features blocking deploys, divergent scaling or SLO needs (e.g., payments vs. catalog), clear domain boundaries, and mature CI/CD + observability tooling.

??? question "5. Monolith with high deployment risk & tight coupling"
    **Prompt:** You have a monolith with high deployment risk, tightly coupled modules, and increasing release conflicts. How would you decide whether to modularize it, extract selected services, or redesign?

    **Revision hint:** Do **not** rewrite everything blindly. First enforce internal module boundaries and data ownership, add automated tests and feature flags, then selectively extract the highest-risk or highest-churn capability (strangler fig pattern).
