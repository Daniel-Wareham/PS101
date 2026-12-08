# Maine broader search — November 3, 2026

The working workbook remains `outputs/maine-initial/Campaign Data.xlsx`. It now contains 15 collection/source-container records: the six initial press releases and nine new sources. Two label-instance records identify explicit wording in a campaign-attributed email and a candidate interview transcript. None is finalized for analysis. The new **Access and leads** sheet contains eight further leads, limitations and exclusions.

## What the broader search establishes

The initial six-release batch was narrow. Absence of a term in those release texts says nothing about its frequency in the wider campaign.

| Record | Source | Finding and verification limit |
| --- | --- | --- |
| ME-SEN-SC-004 | [Team Collins email, September 8](https://politicalemails.org/messages/2401268) | Archived body uses “socialist playbook” and names Jackson. Archive attribution and body payer disclaimer both identify Collins for Senator. Raw original headers are unavailable; independent authentication TODO. The opening description of a Sanders political director is retained as unverified copy, not treated as a biographical fact. |
| ME-SEN-SC-005 | [POLITICO interview with Collins](https://www.youtube.com/watch?v=zApwsQdw_cU&t=637s) | YouTube transcript at 10:37 records “he's essentially a Democratic socialist,” referring to Jackson. Audio check and final treatment TODO. A different DSA reference near 8:18 concerns Platner and must not be merged with this instance. September 2 release date is corroborated by the [September 3 Press Herald report](https://www.pressherald.com/2026/09/03/susan-collins-launches-1st-attack-ads-in-reelection-campaign-for-senate/). |
| ME-SEN-DEB-001 | [October 6 broadcaster video](https://www.youtube.com/watch?v=c7UM5-_GCx8), [secondary transcript](https://semblen.com/races/me-senate/debates/2026-10-06) | Secondary transcript attributes the socialism/DSA question to moderator Gregg Lagerquist. Jackson responds in terms of health-care access. A moderator question is not a candidate's use or self-identification. YouTube caption export failed; audio and speaker boundaries TODO. |
| ME-SEN-DEB-002 | [October 15 Maine PBS debate and transcript](https://video.mainepublic.org/video/us-senate-debate-61dc0o/) | Primary broadcaster page saved. No match for socialis in retrieved page text, but full speaker-level and audiovisual assessment TODO. This is a source container, not two automatically counted campaign messages. |
| ME-SEN-TJ-004 | [Jackson Instagram pledge, September 12](https://www.instagram.com/troyjackson207/p/DdMfMtsFDOk/) | Caption and single graphic inspected and saved. Policy messaging and progressive identity appear; no socialist/socialism label observed. Theme judgments remain TODO. |
| ME-SEN-SC-006 | [Collins Instagram reel, October 30](https://www.instagram.com/susancollinsforsenate/reel/DfIaNY-BnaT/) | Caption recorded. Full video/audio review TODO; caption alone cannot establish absence of the label. |
| ME-SEN-TJ-005 | [Jackson “Heart” ad](https://www.youtube.com/watch?v=wxGSWlu-tf8) | Campaign channel verified; 30-second caption transcript saved. No socialist/socialism token observed in captions. Video frames and precise date verification TODO. |
| ME-SEN-SC-007 | [Collins “Cord of Wood” ad](https://www.youtube.com/watch?v=hRLd5xuYOhs) | Campaign channel verified; caption transcript saved, including approval statement. No socialist/socialism token observed in captions. Video frames, exact publication date and airing documentation TODO. |
| ME-SEN-TJ-006 | [Public yard-sign photograph](https://commons.wikimedia.org/wiki/File:Political_yard_signs_Scarborough_ME_September_2026_01.jpg) | Front shows candidate name and Maine branding. No socialist label visible. Photograph date September 26 is not sign publication date. Sponsor/payer and reverse side TODO. Author Artaxerxes, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); original photograph saved unchanged. |

Online ad copies are evidence of creative content, not proof of TV airing, impressions, reach or spending. The ads index at [Semblen](https://semblen.com/races/me-senate) was used for discovery; its automated rhetorical ratings were not imported as this project's coding. Station-level FCC political-file contracts have not been audited.

## Links needing manual review

- **Access restored after user CAPTCHA:** [Publicly posted image of an anti-socialism ad](https://www.reddit.com/r/Maine/comments/1wmb633/using_socialism_as_a_scare_tactic_while_also/). The initial image link opened Reddit’s “Prove your humanity” challenge. On November 3 the user completed it; the post and image element became accessible. Downloading the image timed out, so no local copy was saved and the image itself was not inspected. TODO: capture all panels, payer line and dates; determine whether this is print, digital or another format. Commenter descriptions are not campaign evidence.
- **Partial article / missing original mailer:** [n+1 mailer report](https://www.nplusonemag.com/online-only/election-special/send-some-of-these-guys-packing/). The archive listing references a mailer; the accessible article portion did not expose the original artifact or full passage. TODO: original front/back and sponsor. No paywall bypass attempted.
- **Unverified mailer lead:** [Article linking a purported Jackson mailer image](https://www.thegatewaypundit.com/2026/10/oops-troy-jackson-campaign-mailer-features-woman-town/). The reported image is linked through X. TODO: inspect original artifact and disclaimer. The article's allegations are not adopted as findings.
- **Audio/transcript check:** [October 6 debate](https://www.youtube.com/watch?v=c7UM5-_GCx8). Browser title and broadcaster verified, but transcript export was unavailable. The [C-SPAN transcript mirror](https://fight.fudgie.org/search/show/cspan/episode/20261007_CSPAN_1542-1641_EDT_Campaign_2026_Maine_US_Senate_Debate) locates the moderator's question around 32:21 in that rebroadcast, not necessarily the same timestamp in the YouTube recording.

The remaining two debates are leads: [October 8](https://youtube.com/live/qHWVvlZCRXA) and [October 13](https://www.youtube.com/watch?v=9cXhqabYBF4). Their video URLs were located via the election article's debate references; full primary-source verification and capture remain TODO. These were not marked as inaccessible.

## Outside sources and unsuccessful searches

- A [video ad indexed as paid for by NRSC](https://www.youtube.com/watch?v=S_oTyYzV7-c) contains a Collins approval statement in the secondary transcript. The current official-campaign-only rule excludes party-committee material; payer/coordinated-ad status remains a review question rather than silently assigning authorship to Collins.
- General searches for Collins/Jackson billboards did not yield a verified 2026 billboard creative. That is a search limitation, not evidence no billboard existed.
- Merchandise sites selling Jackson signs were not treated as official campaign sources without an official link or payer verification.
- Social searches for socialist language returned no useful indexed Instagram/YouTube hits. Direct visits to the verified accounts located accessible posts and campaign video uploads. Search-engine silence is not evidence the accounts never used the term.
- Search terms included candidate names with socialist/socialism, debate/full transcript, mailer, billboard and yard signs; domain-specific searches covered Instagram, YouTube, Facebook, campaign domains, MS NOW, Substack and politicalemails.org. MS NOW retrieval was blocked by robots; the POLITICO video and archived email supplied stronger accessible leads. This was a purposive discovery pass, not an exhaustive platform census.

## Storage and analytical decisions

Public HTML, primary video-caption exports, caption notes and original photographs are stored in `Data/source_archive/ME-SEN/broader-search/`, with a SHA-256 manifest. The full POLITICO transcript is preserved; only the relevant short excerpt is entered in the coding table. HTML captures are not offline bundles of every embedded asset. The secondary debate/ad index files retain their original source context.

The workbook codebook is now v0.3. It adds debate, interview, public sign and mailer types. Keep source origin, campaign authorship and speaker separate. A whole debate must not count as a single candidate-authored message or be counted twice automatically. TODO: choose response/exchange units and comparable denominators before frequency analysis. This purposive label search must not be pooled with an unfiltered sample to estimate prevalence without documenting selection.

All uncertain inclusion, authenticity, dating, sponsorship, interpretation and segmentation decisions remain TODO. AI assisted search, browser inspection, source preservation, caption extraction and provisional record entry. No campaign was contacted, followed or subscribed to, and the agent did not complete any CAPTCHA; the user completed the Reddit challenge.

### L001 image supplied by user — November 3 update

User supplied image on 2026-11-03, associated with Reddit lead L001. Visible text includes “SEE SOCIALISM WIN AND MAINERS LOSE” and “IF TROY JACKSON WINS, DEMOCRATIC SOCIALISM WINS.” Explicit label language targets Jackson negatively. These are advertising claims, not verified facts about his ideology. No payer disclaimer or date is visible in the supplied crop. TODO: sponsor, date, full front/back, distribution format and final coding. Do not attribute to Collins campaign without evidence. Image retained as lead pending eligibility; not added to finalized campaign sample. Detailed visual interpretation left to user.

Archived image: `Data/source_archive/ME-SEN/broader-search/reddit-L001-user-supplied.png`. This supersedes the earlier access/download limitation for this lead.

### L001 payer and format update — user-supplied door hanger

2026-11-03: User supplied a fuller, related door-hanger image and source URL https://www.reddit.com/r/YAPms/comments/1w6knip/elons_super_pac_is_door_knocking_in_maine_with/. Visible disclaimer: PAID FOR BY AMERICA PAC. NOT AUTHORIZED BY ANY CANDIDATE OR CANDIDATE’S COMMITTEE. WWW.THEAMERICAPAC.ORG. Payer recorded from printed disclaimer, not independently authenticated. Physical format: door hanger. Shares wording and imagery with earlier L001 crop, but headline/layout differ (new heading: TROY JACKSON IS A LOT LIKE PLATNER. ONLY WORSE); retain as related creative variant rather than assume identical artifact. Explicit socialism/democratic socialism references target Jackson negatively. Outside-group material: excluded from official-campaign analysis sample, retained as contextual evidence. TODO: exact publication/distribution date and independent provenance. Printed October 5 early-voting and November 3 election references are not publication dates. Actual door-knocking distribution and Elon Musk connection are not independently verified from the supplied image.

This supersedes payer/format uncertainty for the newly supplied variant; the earlier crop has no visible disclaimer of its own.

### L009 additional door hanger — user supplied

L009 — user supplied door-hanger image, received 2026-11-03. Source URL supplied by user: https://x.com/andrewperezdc/status/2106152582573854793/photo/1
QR destination reported by user (not independently decoded or visited): https://votesafe.org/me/voting?utm_source=of&utm_medium=pr&utm_campaign=u045452_na_me
Visible text: SOCIALISM IS COMING FOR MAINE; MAKE A PLAN TO VOTE TO STOP IT; TROY JACKSON IS A LOT LIKE GRAHAM PLATNER, ONLY WORSE; BOTH ADVOCATE FOR SOCIALIZED HEALTH CARE. Negative socialism association is explicit; socialized health care retained separately from the exact socialism label. Other allegations in the creative are unverified advertising claims. No payer disclaimer visible on supplied side. Do not infer America PAC sponsorship from resemblance or QR destination. TODO: sponsor, exact publication/distribution date, reverse side, provenance, final inclusion and coding. Printed voting dates and cited article dates are not publication dates. Distinct creative from L001; retained as contextual lead pending official-campaign eligibility.

### L009 QR destination payer verification

2026-11-03 QR-destination follow-up: https://votesafe.org/me/voting retrieved with web tool after tracked URL failed. Footer explicitly states: “Paid for by America PAC. Not authorized by any candidate or candidate’s committee.” Website payer verified. Door-hanger attribution: America PAC, inferred from user-reported QR destination and its explicit disclaimer; not a directly visible printed disclaimer on this image. Exact tracking-parameter response not retrieved; QR not independently decoded. Publication/distribution date remains TODO. Retain as outside-group context, excluded from official-campaign sample.
