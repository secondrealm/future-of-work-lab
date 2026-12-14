# Archive manifest

[Open the complete item inventory](archive-manifest.csv) · [Privacy and availability](data-availability.md) · [Preservation notes](preservation-notes.md)

The inventory covers **36 current OSF files and one earlier file version**, 26 wiki revisions, two approved registration responses, four citation extracts and four license references. The license references share two text files.

| Record | Original scholarly record | Public selection |
| --- | --- | --- |
| [Pilot](../research/01-pilot-study/) | [10.17605/OSF.IO/X8976](https://doi.org/10.17605/OSF.IO/X8976) | Three methods documents, ten home revisions and two ethics texts |
| [Phase 2](../research/02-phase-two/) | [10.17605/OSF.IO/HYG9Q](https://doi.org/10.17605/OSF.IO/HYG9Q) | Survey, six literature summaries and ten home revisions |
| [Registration](../research/03-preregistration/) | [10.17605/OSF.IO/4256S](https://doi.org/10.17605/OSF.IO/4256S) | Original and revised approved responses |
| [Working paper](../research/04-working-paper/) | [10.17605/OSF.IO/TXVY6](https://doi.org/10.17605/OSF.IO/TXVY6) | Paper, survey, eight figures, seven survey datasets, five codebook files and three home revisions |

The [working paper PDF](../research/04-working-paper/Measuring_Human_Experience_AI_Working_Paper_vPreprint_2025-05-14.pdf) comes from [OSF file wxzby](https://osf.io/wxzby/). The separate [SSRN DOI 10.2139/ssrn.5255065](https://doi.org/10.2139/ssrn.5255065) identifies the paper. The PDF checksum pertains to the OSF copy.

## Reading the inventory

- **Original path or field** is relative to the OSF storage root for files. Wiki pages, form responses and metadata extracts use the page name, response ID or field. Repository paths start at the Git root.
- **Source URL** identifies the original version or page. Dataset entries link directly to the original version downloads.
- **Version or capture** records an OSF revision, response ID, license version or capture date. Source timestamps retain OSF precision. Blank timestamps indicate no separate timestamp was supplied for the extract.
- **Bytes and SHA-256** describe the preserved bytes. For registration Markdown, citations and license extracts they describe the exported representation. The approved response IDs identify the underlying form records.
- **Disposition** identifies original files, extracts and local-only items. A blank repository path marks an item excluded from Git. Missing uploads have no available bytes or checksums and are listed in [data availability](data-availability.md).

To check one file from the repository root, compare the result with its inventory row.

```sh
shasum -a 256 research/04-working-paper/Measuring_Human_Experience_AI_Working_Paper_vPreprint_2025-05-14.pdf
```
