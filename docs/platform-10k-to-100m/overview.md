# Scaling from 10,000 to 100 Million Users

Do not build a 100-million-user topology on Day 1. Design for **10× your current workload**, enforce stateless seams from launch, and unlock each architectural tier only when live telemetry crosses predefined saturation thresholds.

!!! info "Baseline Assumptions"
    All capacity figures across this documentation follow a standard consumer-platform baseline: **20% DAU**, **20 API calls per DAU per day**, a **3× peak-to-average multiplier**, an **80:20 read-to-write split**, and **25 KB of persisted data per DAU per day** (2× replication).

## Architecture Evolution Overview

![Five-stage platform architecture evolution schematic](../assets/five-stage-evolution.png)

## Five Workload Tiers at a Glance

| Workload Tier | Registered Users | DAU (20%) | Peak QPS (3×) | Read / Write QPS | Annual Storage (2× Rep) | Primary Architecture Pattern |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| [Stage 1 · Launch](stages/stage-1-10k.md) | 10,000 | 2,000 | ~12 req/s | 10 / 2 | ~36 GB | Modular monolith + managed primary DB |
| [Stage 2 · Traction](stages/stage-2-100k.md) | 100,000 | 20,000 | ~120 req/s | 96 / 24 | ~365 GB | L7 LB + stateless pods + Redis + Read Replica |
| [Stage 3 · Growth](stages/stage-3-1m.md) | 1,000,000 | 200,000 | ~1,200 req/s | 960 / 240 | ~3.6 TB | CDN + DB Connection Pooler + Async Write Queue |
| [Stage 4 · Scale](stages/stage-4-10m.md) | 10,000,000 | 2,000,000 | ~12,000 req/s | 9.6K / 2.4K | ~36 TB | Horizontal DB sharding + domain services + OLAP offload |
| [Stage 5 · Global](stages/stage-5-100m.md) | 100,000,000 | 20,000,000 | ~120,000 req/s | 96K / 24K | ~365 TB | Multi-region cellular stacks + GeoDNS + async replication |

## Core Rule

> Start building the next architectural tier when growth forecasts show you will hit a threshold within **2× the engineering lead time** needed to ship it.
