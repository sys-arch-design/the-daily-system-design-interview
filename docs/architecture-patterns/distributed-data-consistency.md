# Maintaining Data Consistency Across Microservices Without 2PC

## 1. The Interview Question

> Two microservices need to update related business data. How would you maintain consistency without a distributed database transaction?
{: .interview-question }

!!! info "What the Interviewer Is Looking For"
    Interviewers want to see that you understand why **Two-Phase Commit (2PC)** fails at scale across microservices and how production systems combine **three complementary patterns**—**Saga**, **Transactional Outbox**, and **Idempotent Consumers**—to achieve reliable **eventual consistency**.

---

## 2. Understanding the Problem (Concrete Example)

Imagine an e-commerce checkout spanning two independent services, each owning its own private database:

- **Order Service** owns `Orders DB`
- **Payment Service** owns `Payments DB`

In a **monolith**, both tables live in one database, so you wrap both writes inside a single `BEGIN ... COMMIT` ACID transaction. If the card declines, the database automatically rolls back the order.

In **microservices**, there is no shared database transaction. Using a distributed lock like **Two-Phase Commit (2PC / XA)** forces both databases to hold locks across network calls—crushing throughput, coupling availability (if either service is down, nobody can commit), and leaving locks stuck if the coordinator crashes.

Without 2PC, two failure traps appear:

1. **Partial failure:** `Order Service` saves the order, then `Payment Service` declines the card—leaving an unpaid order unless you explicitly undo it.
2. **Dual-write & retry bugs:** `Order Service` commits to `Orders DB` and crashes *before* publishing an event to Kafka (a **lost event**), or Kafka retries a message after a timeout and charges the customer twice (**duplicate processing**).


<iframe class="interactive-viz-frame" src="../../assets/interactive/distributed_consistency_problem.html" height="515" loading="lazy" title="Interactive Diagram: The Distributed Consistency Problem"></iframe>

---

## 3. Three Core Architectural Patterns (Interactive Diagrams)

### Pattern 1: The Saga Pattern *(Workflow & Rollback Without Locks)*

- **Beginner Analogy:** Booking a trip with a separate airline and hotel. There is no shared "undo" button across both companies. You book the flight first, then try to book the hotel; if the hotel is full, you issue a **compensating action** (cancel the flight).
- **How It Works:** Break the workflow into a sequence of **local ACID transactions**. Each step commits immediately (releasing DB locks) and triggers the next step. If a downstream step fails, the Saga executes **compensating transactions** in reverse order (`Order: PENDING → CANCELLED`).
- **Orchestration vs. Choreography:**
    - **Orchestration:** A central **Saga Orchestrator** sends explicit commands (`CreateOrder`, `ChargePayment`, `CancelOrder`). Best for complex 3+ step flows.
    - **Choreography:** Services react to each other's domain events (`OrderCreated → PaymentFailed → OrderCancelled`) over a broker like Kafka. Simpler for 2–3 services, harder to trace as workflows grow.

<iframe class="interactive-viz-frame" src="../../assets/interactive/saga_phone_order_autoplayer.html" height="445" loading="lazy" title="Auto-Playing Saga Walkthrough: Buying a ₹10,000 Phone"></iframe>

<iframe class="interactive-viz-frame" src="../../assets/interactive/saga_pattern_simulator.html" height="510" loading="lazy" title="Interactive Diagram: Saga Pattern Simulator"></iframe>

---

### Pattern 2: The Transactional Outbox Pattern *(Eliminating Lost Events)*

- **Beginner Analogy:** Writing a customer receipt and dropping the mailing envelope into your office's **Outbox tray** in the exact same step. Even if you leave your desk (the app crashes), the mail courier reliably picks up the envelope and delivers it.
- **The Problem It Solves (Dual-Write):** Calling `ordersDB.save(order)` followed by `kafka.publish(OrderCreated)` is **not atomic**. If the pod crashes between those two calls, the order is saved in Postgres, but `Payment Service` never learns it exists.
- **How It Works:**
    1. Inside **one local ACID transaction**, `Order Service` inserts the business row into `orders` **and** inserts the event payload into an `outbox_events` table in the same database.
    2. Either both rows commit or neither commits.
    3. A separate relay process—typically **Change Data Capture (CDC)** like **Debezium** tailing the database WAL—reads new `outbox_events` rows and publishes them to Kafka reliably.

<iframe class="interactive-viz-frame" src="../../assets/interactive/transactional_outbox_pattern.html" height="505" loading="lazy" title="Interactive Diagram: Transactional Outbox Pattern"></iframe>

---

### Pattern 3: Idempotent Consumers *(Surviving Retries Without Double-Charging)*

- **Beginner Analogy:** A bank teller checking a unique **check number** before cashing it. If the same check arrives a second time because of a mail mix-up, the teller sees it was already cashed and returns the original receipt instead of paying out twice.
- **The Problem It Solves:** Because the Outbox relay and Kafka guarantee **at-least-once delivery**, network timeouts *will* deliver the same `evt-901` message more than once. Without protection, two deliveries of a $50 charge bill the customer $100.
- **How It Works:**
    1. Every event carries a unique `event_id` (or `idempotency_key`, e.g., `evt-901`).
    2. `Payment Service` keeps a `processed_events` table with a `UNIQUE(event_id)` constraint in `Payments DB`.
    3. Inside **one local transaction**, `Payment Service` inserts `evt-901` into `processed_events` and records the $50 charge. Retries hit the `UNIQUE` constraint and safely no-op without charging again.

<iframe class="interactive-viz-frame" src="../../assets/interactive/idempotent_consumer_retry.html" height="475" loading="lazy" title="Interactive Diagram: Idempotent Consumer and Deduplication"></iframe>

---

## 4. How the Three Patterns Fit Together

| Pattern | Core Problem Solved | Mechanism | Consistency Guarantee |
| :--- | :--- | :--- | :--- |
| **Saga Pattern** | Multi-service rollback without 2PC locks | Local ACID steps + compensating transactions (`CANCELLED`) | Eventual consistency across services |
| **Transactional Outbox** | Dual-write crash (DB saved, event lost) | Write business row + `outbox_events` in 1 local TX + CDC relay | At-least-once event delivery |
| **Idempotent Consumer** | Duplicate retries (double charges) | `UNIQUE(event_id)` in `processed_events` inside consumer's local TX | Effectively-once processing |

---

## 5. Common Interview Mistakes

??? warning "Click to review the 3 most common pitfalls"
    1. **Recommending Two-Phase Commit (2PC) across microservices:** 2PC holds distributed locks across network boundaries, destroys latency/availability, and isn't even supported by many modern NoSQL/cloud stores.
    2. **Publishing to Kafka directly after `db.commit()`:** Skipping the **Transactional Outbox** leaves a dual-write window where a pod crash silently drops events and creates zombie orders.
    3. **Forgetting idempotency on both forward and compensating steps:** Network retries can duplicate *both* `ChargePayment` and `CancelOrder`—every consumer must deduplicate by `event_id` / `idempotency_key`.

---

## 6. Key Takeaway

You don't need a distributed database lock to keep two microservices consistent. Use a **Saga** for multi-step workflows and compensating rollbacks, pair it with the **Transactional Outbox** (plus CDC) so events are never lost on crashes, and make every consumer **idempotent** so retries never double-charge or corrupt state.
