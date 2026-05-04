# Product Page Content

## Page goal

Explain what Neo ValidOps does, how the workflow operates, and what outputs users receive.

## SEO / metadata

Title:
Product | Neo ValidOps

Description:
See how Neo ValidOps extracts claims, links evidence, classifies validation status, and creates audit-ready reports for AI-assisted technical teams.

Primary H1:
A validation layer for AI-assisted technical workflows.

## Intro section

Eyebrow:
Product

Headline:
Turn generated technical output into structured evidence records.

Body:
Neo ValidOps helps teams review AI-generated code, reports, simulations, and research notes by extracting claims, linking evidence, assigning validation status, and producing audit-ready project records.

Key line:
Neo ValidOps does not replace expert review. It organizes the evidence needed for expert review.

## Product workflow section

Section title:
How Neo ValidOps works

Workflow steps:

### 1. Ingest project artifacts
Users provide project materials such as:
- GitHub repository exports
- Markdown documentation
- PDFs and technical reports
- CSV and JSON metrics
- Simulation logs
- Agent-generated implementation reports
- Test outputs
- Screenshots or exported run summaries

### 2. Extract claims
The system identifies technical statements that require verification.

Examples:
- “The implementation is complete.”
- “The model passed all tests.”
- “The new design improves performance.”
- “The simulation validates the geometry.”
- “The pipeline is production-ready.”
- “The result is reproducible.”

### 3. Match evidence
Each claim is connected to available support:
- source files
- commits
- manifests
- benchmark outputs
- test logs
- metrics tables
- experiment notes
- exported reports
- reviewer comments

### 4. Assign validation status
Claims are labeled as:
- Validated
- Ambiguous
- Unsupported
- Blocked

### 5. Generate audit outputs
The system creates:
- claim table
- evidence map
- artifact ledger
- risk notes
- validation summary
- exportable audit packet

## Input sources section

Section title:
Built for real technical artifacts.

Input cards:

### Repositories
READMEs, implementation notes, tests, commits, issue summaries, and generated reports.

### Structured metrics
CSV, JSON, manifests, benchmark summaries, and evaluation outputs.

### Simulation artifacts
Run folders, logs, generated summaries, field outputs, metadata, and experiment records.

### Documentation
Markdown, PDFs, design notes, technical memos, and project status reports.

### Agent outputs
Coding-agent summaries, implementation plans, audit reports, and generated claim language.

## Output objects section

Section title:
Outputs reviewers can inspect.

Output cards:

### Claim Registry
A structured list of claims extracted from the project.

Fields:
- claim text
- claim type
- source location
- linked evidence
- validation status
- risk level
- reviewer note

### Evidence Graph
A map between claims and supporting materials.

Fields:
- evidence type
- file path or source
- artifact timestamp
- relation to claim
- strength of support
- missing context

### Artifact Ledger
A record of files and outputs used in review.

Fields:
- artifact name
- file type
- source path
- version or hash
- provenance
- review state

### Risk Notes
Flags for claims that should not be repeated without qualification.

Examples:
- unsupported performance claim
- missing comparative benchmark
- stale metric
- missing physical validation
- insufficient sample size
- unclear methodology

### Audit Export
A reviewer-ready package containing status summaries and linked evidence.

Example export structure:
audit-export/
  CLAIMS.md
  EVIDENCE_MAP.json
  ARTIFACT_MANIFEST.json
  RISK_NOTES.md
  VALIDATION_SUMMARY.md

## Status classification section

Section title:
Validation status with clear meaning.

Status table:

| Status | Meaning | Example |
|---|---|---|
| Validated | Supported by linked evidence and defined criteria | “Artifact ingestion completed and manifest exists.” |
| Ambiguous | Evidence exists but does not fully support the stronger claim | “Descriptor separation observed, but sample size is small.” |
| Unsupported | No sufficient evidence was found | “Performance improved” with no benchmark comparison. |
| Blocked | Review cannot proceed because required evidence is missing | “Physical validation complete” with no bench-test record. |

## Human review section

Section title:
Human-in-the-loop by design.

Body:
Neo ValidOps supports review workflows. It does not claim to determine universal truth automatically. A human reviewer can approve, revise, reject, or qualify the system’s classifications.

Review actions:
- Accept classification
- Downgrade claim strength
- Add missing evidence
- Mark claim as blocked
- Rewrite overclaiming language
- Export reviewer-safe wording

## Product principles section

Section title:
Product principles

Principle cards:

### Evidence before confidence
No claim should be promoted without linked support.

### Claim strength matters
A completed software step is not the same as scientific or engineering validation.

### Ambiguity is useful
Ambiguous status is a valid outcome when evidence is incomplete.

### Provenance should be visible
Artifacts, versions, logs, and source files should remain traceable.

### Review should be exportable
Teams should be able to produce clear status packets for partners, investors, reviewers, and internal decisions.

## Product disclaimer section

Use exact copy:
Neo ValidOps supports technical review and evidence organization. It does not replace professional engineering, scientific, legal, regulatory, medical, or security review.

Use exact copy:
Validation status reflects available project evidence and configured criteria, not universal proof.
