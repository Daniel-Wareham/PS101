> **Scope update — November 3, 2026:** The researcher has retained CA-34, Maine Senate and Michigan Senate for full research and a potential three-race report, and broadened eligibility to include El-Sayed. Earlier two-race selection instructions below are historical. Final sample size and allocation are TODO. The current working workbook is outputs/maine-initial/Campaign Data.xlsx; its v0.2 codebook allows TODO for unresolved judgments. See Data/Maine Initial Collection.md.

# Data storage and coding guide

> **Current theme scale — v0.4, November 12, 2026:** For affordability, redistribution, government_control, extremism and political_identity, use **0 = absent, 1 = mentioned only, 2 = substantively discussed, TODO = unassessed or uncertain**. Substantive discussion develops a theme through explanation, policy proposal, argument, example or consequence; a passing reference or standalone identity label is 1. The scale measures depth, not approval or importance. This supersedes binary theme instructions below, retained as historical documentation. Label presence remains separate. Existing substantive 1 values were converted to 2; previous 0/TODO values require review for passing mentions. Pre-migration records are preserved in Data/exports/2026-11-12-codebook-v04. The researcher reviewed CA34-AGT-001-R1 as 2,0,0,0,1 in the five-theme order above. Final inclusion and label treatment remain separate decisions.

Version 0.1 — November 3, 2026. Definitions are provisional until the 10-item pilot.

The blank workbook is [Campaign Data Template.xlsx](outputs/data-template/Campaign%20Data%20Template.xlsx). Save a working copy as Data/Campaign Data.xlsx. Its Codebook sheet contains the field dictionary below. No campaign observations have been entered.

## Workflow

- **Purpose:** Blank collection and coding template for 30–50 unique official campaign communications across two races.
- **Start:** Select the two races and common analytical window. Log sampling rules in Decisions before collection.
- **Collect:** One row per communication in Collection. Keep pending, excluded and duplicate records for an audit trail.
- **Archive:** Save originals in Data/source_archive/<race_id>/<item_id>/. Record project-relative paths.
- **Code:** Pilot 10 items. Record one row per item per coding round in Coding; add linked rows in Labels when labels occur.
- **Themes:** Use numeric 1 = present and 0 = absent after full review. Blank = not coded or not assessable; explain in notes. Multiple themes may be 1.
- **Labels:** One row per distinct label use/target/treatment in a communication. Repetitions with identical function can be grouped with locations.
- **Treatment:** Positive endorses or praises; negative attacks or stigmatizes; neutral describes without evaluation; mixed combines both; unclear lacks enough context.
- **Missing data:** Leave unknown dates blank and explain date_basis. Use unclear for uncertain categorical codes. Never equate missing with absent.
- **Quality check:** Recode a subset later without overwriting earlier coding. Keep one analysis_record=yes per included item after resolving disagreements.
- **Counting:** Count unique included item IDs, not label rows, duplicates or coding rounds. Report denominators and missing codes for each comparison.
- **Scope:** Official campaign communications only. Exclude legislative offices, outside groups, party committees and comments.
- **Dates:** Prefer Oct 1–Nov 3, 2026; earlier 2026 permitted. Undated pages are supplementary. Older cycles are background only.
- **Cases:** CA34: Gonzales-Torres/Gomez; ME-SEN: Jackson/Collins; MI-SEN: El-Sayed/Rogers. Shortlist is not final case selection.
- **Eligibility:** El-Sayed is an opponent-label comparison case; this template does not assert that he identifies as socialist.
- **Archive integrity:** Keep original files unchanged. Put transcripts and analytic excerpts in separate files; record edits or omissions.
- **Versioning:** Template codebook v0.1, November 3, 2026. See Data Storage Guide.md for field definitions and storage conventions.
- **Capacity:** 100 collection rows, 200 coding rows, 300 label rows and 100 decision rows are prepared. Add table rows as needed. Blank rows are not observations.

## Folder and file conventions

```text
Data/
  Campaign Data.xlsx                 # working collection and coding workbook
  source_archive/<race_id>/<item_id>/
    original_01.pdf                  # original capture; keep actual extension
    original_02.png                  # additional carousel image, if needed
    capture_notes.md                # URLs, retrieval time, date evidence, missing parts
  transcripts/<item_id>.txt          # verbatim text with page/frame/time markers
  exports/YYYY-MM-DD/                # UTF-8 CSV exports of each populated table
  ai_records/                       # prompts, session summaries and generated code
```

Use campaign IDs AGT (Angela Gonzales-Torres), JG (Jimmy Gomez), TJ (Troy Jackson), SC (Susan Collins), AE (Abdul El-Sayed), MR (Mike Rogers). Example ID CA34-AGT-001 illustrates the format only. IDs do not encode ideological classification. Do not rename IDs when dates or coding change.

One social post includes its caption and attached images/video. Record caption-only access as incomplete and do not code unseen material as absent. Identical cross-platform content counts once; retain the other URLs. Substantively altered content gets a new item ID with its relationship explained.

Use a common window and an explicit selection procedure across the chosen campaigns. Log searches and source gaps in Decisions, including searches that yield no items. Separate primary, prior-office and undated material in analysis. Record who is left outside a two-campaign comparison.

For label frequency, use final coding records for unique included communications with assessable label status; report unclear/missing separately. Theme percentages use assessable records for each theme. Label-instance treatment counts have a different denominator and must be identified as such. Do not infer exposure or persuasion from these counts.

Before analysis check unique IDs, valid references between sheets, duplicate links, complete required provenance, exactly one final coding record per included item, and consistency between label_present and the Labels sheet. Review all blanks in final coding.

Git can preserve workbook versions, but CSV exports allow readable row-level diffs. Export only populated table records, preserve headers and UTF-8 text, and commit the working workbook, exports, codebook changes and decision log together at milestones. Keep the blank template unchanged.

## Field dictionary

### Collection

| Field | Definition | Allowed categories |
| --- | --- | --- |
| item_id | Stable unique communication ID, e.g. CA34-AGT-001. Never renumber. | Free entry; see definition |
| race_id | CA34, ME-SEN, or MI-SEN. Final two races remain to be selected. | CA34; ME-SEN; MI-SEN |
| campaign | Publishing campaign; use full candidate name. | Free entry; see definition |
| speaker | Person speaking or author credited within the communication. | Free entry; see definition |
| message_target | Named person, group, policy, or self. Use none if no target. | Free entry; see definition |
| source_type | Original communication format. | social post; website page; press release; advertisement; email; other |
| platform | Website, Instagram, YouTube, etc. | Free entry; see definition |
| source_url | Canonical direct item URL, not only an account homepage. | Free entry; see definition |
| official_evidence | Campaign link or other evidence that the source is campaign-controlled. | Free entry; see definition |
| publication_date | Actual race-local calendar date. Leave blank if unknown. | Free entry; see definition |
| published_utc | Exact timestamp if available, as ISO text ending Z. Do not invent a time. | Free entry; see definition |
| date_basis | Evidence for publication date. | timestamp; printed date; inferred; undated |
| race_timezone | America/Los_Angeles for CA34; America/New_York for ME-SEN and MI-SEN. | Free entry; see definition |
| retrieved_date | Date source was accessed and saved. | Free entry; see definition |
| campaign_phase | Phase of the original communication. | primary; general; unclear; not applicable |
| office_context | Office sought in this item; flag prior-office material explicitly. | Free entry; see definition |
| window_group | Preferred dates inclusive; earlier 2026 is allowed. | Oct 1-Nov 3 2026; earlier 2026; undated current; outside 2026 |
| title_or_summary | Brief descriptive title; do not replace source evidence with interpretation. | Free entry; see definition |
| archive_path | Project-relative folder holding original copies and capture notes. | Free entry; see definition |
| transcript_path | Project-relative UTF-8 transcription path. Preserve wording and mark omissions. | Free entry; see definition |
| capture_status | Whether the whole communication was accessible and reviewed. | complete; caption only; partial; unavailable |
| sample_status | Only included records count in the final sample. | pending; included; supplementary; excluded; duplicate |
| duplicate_of | Canonical item_id for identical content. Blank for unique items. | Free entry; see definition |
| other_urls | Additional URLs of identical cross-platform versions, separated by newlines. | Free entry; see definition |
| selection_reason | Inclusion/exclusion reason and sampling rule applied. | Free entry; see definition |
| collection_notes | Missing frames/audio, uncertain date or attribution, and other limitations. | Free entry; see definition |

### Coding

| Field | Definition | Allowed categories |
| --- | --- | --- |
| coding_id | Unique coding record, e.g. CA34-AGT-001-R1. | Free entry; see definition |
| item_id | Links to Collection.item_id. | Free entry; see definition |
| round | Keep original coding; add a row for later coding. | pilot; initial; recode; adjudicated |
| coder | Name or stable coder initials. | Free entry; see definition |
| coded_date | Date of coding. | Free entry; see definition |
| codebook_version | Start with v0.1; revise after pilot and record changes. | Free entry; see definition |
| analysis_record | Exactly one final coding record per included item may be yes. | yes; no |
| label_present | Explicit socialist, socialism, democratic socialist or democratic socialism in reviewed text/audio/visuals. Related terms alone do not qualify. | yes; no; unclear |
| affordability | 1 if costs of living, prices, wages or household purchasing power are substantively discussed. | Free entry; see definition |
| redistribution | 1 if shifting resources through taxes, transfers, wealth distribution or public provision is substantively discussed. | Free entry; see definition |
| government_control | 1 if state ownership, regulation or government versus market power is substantively discussed. | Free entry; see definition |
| extremism | 1 if radicalism, danger, ideological excess or distance from mainstream politics is asserted. | Free entry; see definition |
| political_identity | 1 if political group membership, ideological identity or belonging is substantively discussed. | Free entry; see definition |
| other_theme | Describe a substantive theme not covered above; additions require a codebook decision. | Free entry; see definition |
| evidence_excerpt | Short exact supporting excerpt with page/frame/time reference. | Free entry; see definition |
| coding_notes | Explain ambiguity and theme evidence; no inferred label based only on policy. | Free entry; see definition |

### Labels

| Field | Definition | Allowed categories |
| --- | --- | --- |
| label_id | Unique instance ID, e.g. CA34-AGT-001-R1-L01. | Free entry; see definition |
| coding_id | Links to Coding.coding_id, keeping each coding round separate. | Free entry; see definition |
| exact_label | Exact word or phrase used. | Free entry; see definition |
| label_target | Person, policy, party, group, or self to which label applies. | Free entry; see definition |
| voice | Whose words are these? | campaign voice; quoted other; unclear |
| attributed_speaker | Named speaker for quotation or attribution. | Free entry; see definition |
| label_use | Function in context. | self-identification; labeling opponent; policy description; denial or distancing; quotation or discussion; other; unclear |
| treatment | Evaluation of the label/referent in this instance. | positive; negative; neutral; mixed; unclear |
| excerpt_and_location | Short exact excerpt plus caption, page, frame or timestamp. | Free entry; see definition |
| interpretation_notes | Distinguish quoted sentiment from campaign endorsement. | Free entry; see definition |

### Decisions

| Field | Definition | Allowed categories |
| --- | --- | --- |
| decision_id | Stable ID, e.g. D001. | Free entry; see definition |
| date | Date decision was recorded. | Free entry; see definition |
| decision_type | Type of methodological decision. | sampling; eligibility; duplicate; codebook; disagreement; AI assistance; other |
| affected_ids | Item IDs, coding IDs, or all. | Free entry; see definition |
| issue | Question or ambiguity being resolved. | Free entry; see definition |
| decision | Rule or resolution adopted. | Free entry; see definition |
| rationale_and_evidence | Why, with source or file reference where relevant. | Free entry; see definition |
| codebook_version | Version resulting from the decision, if applicable. | Free entry; see definition |
| recoding_required | Identify affected earlier records and whether recoding is complete. | Free entry; see definition |

## AI record

This template and provisional coding definitions were drafted with AI assistance from Project Plan.md and the current shortlist decisions. No campaign content was coded. Builder retained in Data/ai_records/build_template.mjs.
