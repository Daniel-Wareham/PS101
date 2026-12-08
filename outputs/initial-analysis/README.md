# Reproduce the analysis

Run `python3 outputs/initial-analysis/analyze.py` from the project root with openpyxl installed. An optional argument supplies another workbook path. Open analysis.html beside its SVG files. counts.json contains campaign totals and the item-level exclusion-reason audit.

Each included Collection item joins to its highest numbered R round, falling back to the highest numbered pilot round. The Labels join uses that exact coding_id. Historical labels are therefore counted once. All raw workbook fields are preserved, and derived classifications have separate columns. This initial analysis uses latest coding regardless of analysis_record. Compare the two exports against the workbook before treating a future release as final.

Campaign charts use source affiliation, derived from the item ID. For CA34-AGT-001 the raw campaign cell reads “ci”; the item ID and biography identify Gonzales-Torres. Joint debates and interviews appear only in the overall panels. This also applies to Rogers’s three label occurrences in the joint Michigan debate. The unknown-sponsor sign is counted separately. Focal candidates are Jackson, El-Sayed and Gonzales-Torres. Source affiliation does not establish who spoke; consult the speaker and voice fields.

When adding data, review new campaign IDs, exclusion reasons and raw label categories in the script. The explicit mappings at the top are the reusable classification rules. Unmapped speakers, uses, voices, targets or excluded IDs stop the analysis for review. The primary target of the DSA/AI occurrence is classified as an organization. Theme bars count each source once per theme. Keep 0, 1, 2 and unassessed distinct. The label charts count occurrences, including a DSA membership question and an organizational reference.

Absence of the label and presence of progressive policies are separate judgments. For a future comparison of policy discussion without the label, code the same five themes on the reviewed unit of each excluded source. Record missing media as unassessed and count only sources that have both a confirmed absence and an assessed policy theme.
