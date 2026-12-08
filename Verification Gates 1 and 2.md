> **Scope update — November 3, 2026:** The researcher has retained CA-34, Maine Senate and Michigan Senate for full research and a potential three-race report, and broadened eligibility to include El-Sayed. Earlier two-race selection instructions below are historical. Final sample size and allocation are TODO. The current working workbook is outputs/maine-initial/Campaign Data.xlsx; its v0.2 codebook allows TODO for unresolved judgments. See Data/Maine Initial Collection.md.

# Verification gates 1 and 2

Checked November 3, 2026. Active shortlist: CA-34, Maine U.S. Senate, Michigan U.S. Senate. NY-14 and CO-01 removed at the researcher's request because of expected Democratic dominance. No final two-race selection has been made.

## Scope and result

Gate 1: all three focal candidate pairs are confirmed in official general-election records. Maine's printed-ballot roster is verified; its separate write-in list was located but could not be parsed in this pass. Michigan has four additional listed opponents, recorded below.

Gate 2: campaign-site links were traced to accounts, and at least one individually dated post was inspected for each of the six focal candidates. This is a feasibility check, not a complete account census, eight-item-per-campaign threshold, coded sample, or frequency estimate. Post captions and timestamps were inspected; carousel panels and video contents still require full review before coding.

The date restriction is relaxed: October 1–November 3 remains preferred, earlier 2026 campaign material may be considered, and undated current website material is separately labeled. Primary-election messages and prior-office campaigns must not silently enter a general-election comparison. Access dates are not publication dates. Use a common analytical period for comparative counts, or report period differences explicitly.

## Gate 1: official ballot records

| Race | Official source and inspected location | Confirmed roster | Result |
| --- | --- | --- | --- |
| CA-34 | California Secretary of State, Official Certified List of Candidates, August 27, 2026; physical PDF page 11, printed page 10 | Jimmy Gomez — Democratic; Angela Gonzales-Torres — Democratic | Both candidates confirmed for November 3 general election. This is a Democrat-versus-Democrat contest. |
| Maine Senate | Maine Secretary of State, 2026 General Candidate List — FINAL.xlsx, linked from Upcoming Elections; first two data rows, office US | Susan M. Collins — Republican; Troy D. Jackson — Democratic | Both printed-ballot candidates confirmed. Separate declared-write-in document linked by SOS remains unparsed; do not claim these are the only eligible recipients of votes. |
| Michigan Senate | Michigan Department of State, Official Candidate Listing, General Election, Tuesday November 3, 2026; U.S. Senate section | Abdul El-Sayed — Democratic; Mike Rogers — Republican; Lydia Christensen — Libertarian; Tim Long — U.S. Taxpayers; Douglas P. Marsh — Green; Walter P. Kristy — Natural Law | Focal pair confirmed. A two-campaign study excludes four other listed candidates and must explicitly describe that sampling choice. |

Official source links:

- [California certified list](https://elections.cdn.sos.ca.gov/statewide-elections/2026-general/cert-list-candidates.pdf), downloaded to `Verification Sources/california-certified-2026.pdf`. The text tool rejected its size; local PDF text extraction confirmed the relevant page. [SOS publication notice](https://www.sos.ca.gov/administration/news-releases-and-advisories/2026-news-releases-and-advisories/california-secretary-state-shirley-n-weber-phd-certifies-candidate-list-november-3-2026-general-election).
- [Maine Upcoming Elections](https://www.maine.gov/sos/elections-voting/upcoming-elections), inspected in browser. [Final candidate workbook](https://www.maine.gov/sos/sites/maine.gov.sos/files/inline-files/2026%20General%20Candidate%20List%20-%20FINAL.xlsx), downloaded through the official page to `Verification Sources/maine-candidates-2026.xlsx`; worksheet XML was read directly. The official page labels the list July 27, 2026, 5 p.m.
- [Maine declared write-ins](https://www.maine.gov/sos/sites/maine.gov.sos/files/inline-files/Nov26%20Declared%20Write%20in%20List%20-%20Updated%2010.15.26.pdf), linked on the same official page. Text retrieval returned 403 and browser PDF exposed no readable text. This limitation does not affect confirmation of the two printed candidates.
- [Michigan official general-election listing](https://mi-boe.entellitrak.com/etk-mi-boe-prod/page.request.do?electionType=GEN&electionYear=2026&page=page.miboePublicReport), followed from the [Michigan SOS elections page](https://www.michigan.gov/en/sos/elections). All six Senate rows inspected. No FEC filing was used as a substitute for ballot verification.

## Gate 2: campaign-linked accounts

These links were found on the campaigns' own websites, not inferred from a handle or verification badge. Browser-visible links were used where ordinary text retrieval omitted social icons or returned 403. Viewing an account did not involve following it, signing up, posting, or contacting a campaign.

| Campaign website | Verified Instagram destination | Other linked channels observed |
| --- | --- | --- |
| https://www.angela4congress.com/ | https://www.instagram.com/angela4congress/ | Facebook profile 61575225022271; X @angela4ca |
| https://jimmygomezforcongress.com/ | https://www.instagram.com/jimmygomezca/ | Facebook/X @jimmygomezca; YouTube channel UC3CATll2ZF0-nBwFU1db-xg |
| https://www.jacksonformaine.com/ | https://www.instagram.com/troyjackson207/ | Facebook TroyJacksonmaine; X @troyjackson207; YouTube @troyjacksonformaine |
| https://susancollins.com/ | https://www.instagram.com/susancollinsforsenate/ | Facebook collins4senator; X @SenSusanCollins; YouTube @susancollins4senator |
| https://abdulforsenate.com/ | https://www.instagram.com/abdulelsayed/ | Facebook DrAbdulElSayed; X @AbdulElSayed; YouTube /c/abdulelsayed |
| https://rogersforsenate.com/ | https://www.instagram.com/mikerogersformi/ | Facebook/X MikeRogersForMI; YouTube @MikeRogersForMI |

Gomez's Instagram describes itself as a personal account with political content, but his campaign website links directly to it. The inspected post explicitly asks for votes and discusses his candidacy. Treat this as candidate campaign communication, not blanket permission to include all personal posts. Likewise, a campaign link to an incumbent's mixed-use account does not make legislative-office content eligible.

### Individually inspected post examples

Dates below preserve the platform's displayed calendar date and the first post timestamp from the rendered page's `time` element where available. Instagram may render dates in the viewer's timezone: retain UTC in the collection log and normalize to the race's local timezone before date-based analysis. A UTC date crossing midnight is not a second communication.

| Candidate | Permalink | Displayed date / UTC timestamp | Observed campaign content and limits |
| --- | --- | --- | --- |
| Angela Gonzales-Torres | https://www.instagram.com/angela4congress/p/DfRH4JKlEKh/ | November 2, 2026 / 2026-11-03T05:23:52Z | Caption discusses her coalition and asks voters to vote by November 3. Caption and author verified; all carousel images still need inspection. |
| Jimmy Gomez | https://www.instagram.com/jimmygomezca/p/DfSN0UMKDIF/ | November 3, 2026 / 2026-11-03T15:35:26Z | Caption lists endorsers and asks constituents to vote. Reader comments include ideological attacks, but these are not Gomez's words and must be excluded. |
| Troy Jackson | https://www.instagram.com/troyjackson207/p/DdMfMtsFDOk/ | September 12, 2026 / 2026-09-12T17:08:50Z | Caption frames affordability, retirement, union rights and taxation around working people. Earlier-2026 example enabled by relaxed date rule; full graphic needs visual inspection before coding its text. |
| Susan Collins | https://www.instagram.com/susancollinsforsenate/p/DfQU8Lip6el/ | November 2, 2026 / 2026-11-02T21:58:50Z | Campaign-account caption describes visiting a family farm and its economic contribution. Local-economy/event message, useful as a non-label comparison item. |
| Abdul El-Sayed | https://www.instagram.com/abdulelsayed/p/Deox7eroGKP/ | October 18, 2026 / 2026-10-18T13:22:30Z | Caption emphasizes Michigan identity. Carousel contents still need review; caption alone does not establish ideological self-identification. |
| Mike Rogers | https://www.instagram.com/mikerogersformi/p/DfQ-_C7DhNA/ | November 2, 2026 / 2026-11-03T04:06:10Z | Caption invokes faith, family and freedom and urges voting. Does not itself establish use of a socialist label. |

Additional dated leads observed in the public profile/post recommendations (not fully inspected items):

- Angela: [October 13 video](https://www.instagram.com/angela4congress/reel/DedGHl_us6a/) and [October 24 video](https://www.instagram.com/angela4congress/reel/De5PDOMBRq8/). Clicking a grid post initially triggered a login prompt; direct public permalink navigation worked for the November 2 example above.
- Gomez: [October 23 video](https://www.instagram.com/jimmygomezca/reel/De3Hir_K3yx/), [October 26 video](https://www.instagram.com/jimmygomezca/reel/De9tiSAKJuN/), [October 27 video](https://www.instagram.com/jimmygomezca/reel/DfAxg0ay09Z/), [October 28 video](https://www.instagram.com/jimmygomezca/reel/DfDkHVHhSIn/), and [November 1 post](https://www.instagram.com/jimmygomezca/p/DfN7Y5mv7tD/). These improve the availability assessment considerably relative to his old website archive. Pinned June 2025 posts also appear; grid position is not chronology.
- Jackson: [October 3 post](https://www.instagram.com/troyjackson207/p/DeC0aPTv9cd/) and [November 3 voting post](https://www.instagram.com/troyjackson207/p/DfSNBCsoNYe/). The latter's caption was inspected, but its precise timestamp was not extracted in this pass.

## Interpretation and next decision

All three races remain feasible at the account-access level. CA-34 now has contemporary material from both sides despite Gomez's stale website archive. The two Senate races also retain substantial dated campaign press-release archives, making text collection easier. These observations do not establish relative socialist-label frequency.

Before choosing two races, collect and deduplicate enough substantive communications from each focal campaign, including messages without ideological labels. Exclude reader comments, independent organizations' posts and reposted material whose campaign authorship is not established. Do not treat every collaboration appearing on a candidate's grid as authored by the candidate.

Jackson qualifies through his earlier DSA endorsement. El-Sayed remains a researcher-authorized opponent-label case; gate 1 verifies candidacy, not ideological identity. A comparison must keep that distinction explicit.

## Research and preservation record

AI assisted public-web search, official-document inspection, browser inspection of campaign links and post captions, timestamp extraction, and drafting this report. No accounts were logged into or subscribed to. The two downloaded official records are retained; the Michigan roster is documented by its exact official URL and extracted names above. Social permalinks, dates and summaries are verification notes, not complete saved copies of every image/video. The full source archive remains future collection work.
