# Submission documents (TSIS #01)

| File | What |
|------|------|
| `01_Report.md` → `01_Report.pdf` / `.docx` | Report: requirements, ethics, design, UML, traceability, tests, launch, reflection |
| `03_AI_Evidence.md` → `.pdf` / `.docx` | Seven AI exchanges: exact prompts, complete responses, evaluation |
| `img/` | Screenshots and rendered Mermaid diagrams (source in `docs/design.md` and the report appendix) |

`04_Demo.txt` is kept outside the repository because it names the final commit.

Rebuild a PDF: `pandoc 01_Report.md -s --embed-resources --css=print.css -o r.html` and print it from a browser.
