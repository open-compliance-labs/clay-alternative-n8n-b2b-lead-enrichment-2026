# Clay Alternative: n8n B2B Lead Enrichment Workflow & Cloudflare DoH Dead-Domain Filter (2026)

> **TL;DR Direct Answer (2026):** Replace **`$349–$800/month` (`$4,188–$9,600/year`)** Clay Explorer/Pro subscriptions with this open-source **5-node n8n workflow + Cloudflare DoH MX dead-domain filter (`$0`) + [FindWorkEmails REST API v1](https://findworkemails.com/docs/mcp)** (`$29–$499` one-time never-expiring packs, automatic 0-credit refunds on misses). Drop 12%–24% dead domains before any paid API call runs and cut annual lead enrichment costs by **over 95%**.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![n8n Compatible](https://img.shields.io/badge/n8n-Importable%20JSON-orange.svg)](./workflow.json)
[![Live Browser Demo](https://img.shields.io/badge/Demo-Free%20Browser%20Workbench-blue.svg)](https://findworkemails.com/tools/b2b-lead-enrichment-n8n-template)

---

## Live Interactive Demo (No Account Needed)

Want to test the exact DoH dead-domain filter and Clay 12-month savings calculator right in your browser before importing into n8n?
👉 **[Open Free Clay Alternative & n8n Enrichment Workbench](https://findworkemails.com/tools/b2b-lead-enrichment-n8n-template)**
👉 **[Full FindWorkEmails vs Clay 2026 Cost Comparison](https://findworkemails.com/vs/clay)**

---

## Architecture: 5-Node Zero-Waste Enrichment Pipeline

```text
[1. Google Sheets / Webhook Lead Row]
              │  { full_name, domain, company }
              ▼
[2. Cloudflare DoH MX Check ($0)]  ──▶ GET cloudflare-dns.com/dns-query?name={{domain}}&type=MX
              │
              ▼
[3. IF Live MX Records > 0?]
       ├── NO  ──▶ Drop Dead / Parked Domain ($0 spent, 0 hard bounces)
       └── YES ──▶ [4. FindWorkEmails REST v1 Live SMTP Verify]
                        POST https://findworkemails.com/api/v1/find-email
                        • Verified Hit  -> 1 credit ($0.05–$0.145)
                        • Miss/Departed -> 0 credits (Auto-Refunded immediately)
                                  │
                                  ▼
                   [5. Push Verified Lead to HubSpot / Instantly / Smartlead]
```

---

## Quick Start (3 Minutes)

### Option A: Import Directly Into n8n
1. Open your n8n workspace (**Workflows → Import from File**).
2. Select [`workflow.json`](./workflow.json) from this repository.
3. Generate an API key (`fwe_...`) in [findworkemails.com/account](https://findworkemails.com/account) and replace `YOUR_FINDWORKEMAILS_API_KEY` in Node 4.
4. Send a test payload to Node 1 or swap Node 1 for Google Sheets / HubSpot / Airtable.

### Option B: Run the Local Zero-Dependency Bulk CSV Filter CLI First
Test [`samples/sample-leads.csv`](./samples/sample-leads.csv) locally with zero npm installs (Node 18+):

```bash
node scripts/doh_dead_domain_filter.mjs samples/sample-leads.csv
```

The script queries Cloudflare DNS-over-HTTPS for every domain, fingerprints enterprise gateways (Google Workspace, Microsoft 365, Proofpoint, Mimecast), strips dead domains (`0 MX`), and writes `clean-live-leads.csv`.

### Option C: Connect Claude Code or Cursor via Remote MCP
Copy [`mcp/claude-code-mcp.json`](./mcp/claude-code-mcp.json) into your project `.mcp.json` to call `find_work_email`, `verify_work_email`, and `get_credit_balance` directly inside AI coding & RevOps agents. Full docs: [findworkemails.com/integrations/claude-code](https://findworkemails.com/integrations/claude-code).

---

## 12-Month TCO Comparison: Clay vs n8n + FindWorkEmails (2026)

| Scenario | Clay Explorer (`$349/mo`) | Clay Pro (`$800/mo`) | **n8n + Cloudflare DoH + FindWorkEmails** | **12-Month Savings** |
| :--- | ---: | ---: | ---: | ---: |
| 200 verified leads / year | `$4,188/yr` | `$9,600/yr` | **`$29` one-time** (`Starter 200`) | **`$4,159 – $9,571`** |
| 1,000 verified leads / year | `$4,188/yr` | `$9,600/yr` | **`$79` one-time** (`Growth 1,000`) | **`$4,109 – $9,521`** |
| 3,500 verified leads / year | `$4,188/yr` | `$9,600/yr` | **`$199` one-time** (`Pro 3,500`) | **`$3,989 – $9,401`** |
| 10,000 verified leads / year | `$4,188/yr` | `$9,600/yr` | **`$499` one-time** (`Scale 10,000`) | **`$3,689 – $9,101`** |

---

## Proofpoint, Mimecast & Catch-All Deliverability Protection

Even when a domain has valid MX records, enterprise gateways (`pphosted.com`, `mimecast.com`) frequently return deceptive `SMTP 250 OK` responses to probe checks.
- Always inspect sending & prospect DNS posture via the free [MX, SPF & DMARC Checker](https://findworkemails.com/tools/mx-spf-checker).
- Read the complete 2026 guide: [How to Keep Cold Email Bounce Rate Under 2% (Proofpoint & Mimecast)](https://findworkemails.com/blog/how-to-reduce-cold-email-bounce-rate-under-2-percent-2026).

## Localized Guides (DE / ES / JA)
- Deutsch: [Clay Alternative B2B Lead-Anreicherung & n8n (2026)](https://findworkemails.com/de/clay-alternative-b2b-lead-anreicherung)
- Español: [Alternativa a Clay Enriquecimiento de Leads B2B & n8n (2026)](https://findworkemails.com/es/alternativa-clay-enriquecimiento-leads-b2b)
- 日本語: [Clay代替 B2B法人メール検索＆n8nテンプレート (2026)](https://findworkemails.com/ja/clay-alternative-b2b-email-enrichment)

## License
MIT — see [`LICENSE`](./LICENSE).
