# Data availability and participant privacy

## Materials available here

The [codebook folder](../research/04-working-paper/data/codebook/) contains the variable dictionary, item-level summary statistics, battery diagnostics, cluster labeling key and original explanatory README. These tables describe variables, aggregate results or cluster labels. They contain no rows representing individual participants.

The repository also includes both survey instruments, the original preprint and eight published figures. One regression plot displays individual points without respondent labels. The original figures are unchanged.

## Original OSF survey datasets

The [dataset index](../research/04-working-paper/data/) lists the two cleaned exports and five derived files, with direct links to their public OSF versions. All seven retain the original filenames, contents, SHA-256 checksums and CC BY 4.0 attribution. The project owner confirmed authorization for GitHub redistribution on December 13, 2026.

The [Phase 2 survey](../research/02-phase-two/Survey_Instrument_Phase2_Understanding_AI_Workplace.pdf) and [working paper survey](../research/04-working-paper/survey/Survey_Instrument_v2025-5-14.pdf) use the same consent wording for analysis and a research write-up. The [paper](../research/04-working-paper/Measuring_Human_Experience_AI_Working_Paper_vPreprint_2025-05-14.pdf) describes aggregate reporting and public sharing of de-identified datasets through OSF. The survey wording does not mention GitHub. See also the [revised registration](../research/03-preregistration/revised.md).

### Privacy review

No obvious direct participant identifiers were detected in the seven exports. The review checked the fields and values for contact information, names, locations, role descriptions, distinctive text and cross-file linkage. Anonymity cannot be guaranteed.

- Both cleaned files, both WithIndices files and clustered_data combine narrative text with detailed demographic and employment fields.
- The open-ended file includes work experiences that can match records in larger exports.
- The ClusterData file contains numeric scores and blanks. Score patterns and row order permit links to the other files.

No responses were redacted, transformed or reanalyzed. Users should avoid identifying participants or combining distinctive quotations with details about a respondent’s background.

## Unavailable and incomplete materials

- **Analysis scripts.** OSF’s code folder contained a planning README only. No source scripts were present.
- **Appendices.** The separate appendices folder contained a planning README only. Appendices in the paper remain in the PDF.
- **Survey history.** OSF returned HTTP 410 for removed Phase 2 uploads `681342774830c40a643cbf80` and `68133f79f3ba4952077c59d9`. Both surviving survey documents are preserved under their respective records.
- **Codebook history.** An activity entry records an update, but OSF exposed only the first README revision. A request for revision 2 returned HTTP 404.
- **Pilot ethics statement.** The first revision returned zero bytes. Revisions 2 and 3 contain text.
- **Other empty storage.** The original working paper archive folder was empty. The registration stored its responses in an OSF form with no separate attachments.

No missing content has been reconstructed. The [manifest](archive-manifest.md) distinguishes unavailable materials from files deliberately retained only in the independent archives.
