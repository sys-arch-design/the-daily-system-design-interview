# The Daily System Design Interview

A scalable **MkDocs Material** knowledge base covering practical system design interview questions, Kubernetes and database scaling scenarios, and an end-to-end 5-stage platform evolution blueprint from **10,000 to 100 million users**.

## Local Preview

```bash
pip install -r requirements.txt
mkdocs serve
```

Open `http://127.0.0.1:8000` to browse locally.

## Adding New Questions

1. Add a new Markdown file under the matching topic folder inside `docs/` (for example, `docs/scaling-scenarios/cache-stampede.md`).
2. Add **one line** under `nav:` in `mkdocs.yml`.
3. Validate and push to `main` — GitHub Actions builds and deploys automatically.
