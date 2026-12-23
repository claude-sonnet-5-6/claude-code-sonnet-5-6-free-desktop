# Claude Code Sonnet 5.6 Free Desktop — Win10/11 Hybrid Coding Runner

<img width="627" height="306" alt="images1" src="https://github.com/user-attachments/assets/9cdbabc1-afc9-45cd-916f-7fb7c32d5fb7" />

A fast **JavaScript ESM** desktop companion and terminal session launcher built around **Anthropic Claude Sonnet 5.6** — delivering hybrid reasoning, a **1M-token maximum context window**, and everyday coding economics (`$2/M input · $10/M output`) inside VS Code and Windows terminals.

<img width="1536" height="1024" alt="images2" src="https://github.com/user-attachments/assets/ca5c7fd0-cc71-4704-bdfe-5550cbb09dab" />

## Hybrid Reasoning Efficiency for High-Volume Engineering

Claude Sonnet 5.6 raises multi-file refactoring speed, Copilot/IDE responsiveness, and sustained tool-calling accuracy while preserving predictable everyday API pricing.

- **Balanced Price / Performance**: Half the token cost of Opus-tier sessions (`$2/M` in, `$10/M` out) for continuous PR reviews and unit test authoring.
- **Hybrid Thinking Toggle**: Fast non-thinking responses for boilerplate edits, adaptive reasoning for complex bug hunts.
- **1M Max Context**: Load full documentation trees, build logs, and monorepo slices in one pass.
- **Native MCP Stdio Registry**: Plug local Git, SQLite, and filesystem servers straight into your session config.
<img width="733" height="408" alt="images3" src="https://github.com/user-attachments/assets/18e0c875-6b9b-405b-8576-236effa7af43" />


## Node.js ESM Cost Estimator and Hybrid Mode CLI

Run the zero-dependency Node.js 20+ CLI (`files/src/sonnetCli.mjs`) to compute Sonnet 5.6 session budgets or generate an MCP-enabled workspace profile.

<img width="576" height="288" alt="images4" src="https://github.com/user-attachments/assets/0c6a0806-d834-4b0f-974e-97a6d1032b6e" />
<img width="631" height="312" alt="images5" src="https://github.com/user-attachments/assets/2f4d7866-d03d-4c2c-8c80-ccaa6e15d5fc" />

### CLI Usage

```bash
node src/sonnetCli.mjs budget --in-k 400 --out-k 35 --thinking adaptive
node src/sonnetCli.mjs workspace --project my-service
```

### Pricing Reference

| Parameter | Value | Notes |
| :--- | :--- | :--- |
| Model ID | `claude-sonnet-5-6` | Released Dec 2026 |
| Input / Output | `$2 / $10 per 1M` | Everyday coding tier |
| Context Limit | `1,000,000` tokens | Long-repo hybrid reasoning |

### License

MIT License.
<img width="2400" height="1256" alt="images6" src="https://github.com/user-attachments/assets/43f7822d-a29e-4b2d-86a8-a72efe2378fc" />
