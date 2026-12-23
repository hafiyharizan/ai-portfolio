"""Builds public/resume.pdf.  Usage: pip install reportlab && python scripts/build_resume.py"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    HRFlowable, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle,
)

OUT = Path(__file__).resolve().parent.parent / "public" / "resume.pdf"
INK, GREY, LINK = HexColor("#111111"), HexColor("#555555"), "#0b4f9c"
MARGIN = 45.354
WIDTH = A4[0] - 2 * MARGIN


def style(name, size, leading, bold=False, **kw):
    return ParagraphStyle(name, fontName="Helvetica-Bold" if bold else "Helvetica",
                          fontSize=size, leading=leading, textColor=kw.pop("color", INK), **kw)


NAME = style("name", 26, 30, bold=True)
ROLE = style("role", 11.5, 15, bold=True, color=GREY, spaceAfter=2)
CONTACT = style("contact", 9, 12)
HEAD = style("head", 11, 14, bold=True, spaceBefore=6, spaceAfter=3)
BODY = style("body", 9.3, 12.6, spaceAfter=3.5)
SKILL = style("skill", 9.3, 12.6, spaceAfter=1.5)
JOB = style("job", 9.3, 12, bold=True)
DATE = style("date", 9.3, 12, bold=True, alignment=2)
BULLET = style("bullet", 9.1, 12, leftIndent=11, bulletIndent=2, spaceAfter=2)

SUMMARY = [
    "Senior software engineer with 4+ years designing, building and running production data platforms, ETL "
    "pipelines and backend services. Works primarily in Python, PHP and SQL, with JavaScript and TypeScript front "
    "ends, and ships through Docker and GitLab CI/CD.",
    "Now on the Data Mesh Platform team at IMDEX. Previously engineered data feeds integrating multiple HR systems at "
    "WA Health and led a 12-analyst team's move to Git-based version control. Before that, built platforms at Telekom "
    "Malaysia that processed operational network data for 3M+ customers and automated regulatory compliance reporting "
    "end to end. Focused on clean, maintainable code and reliable automation.",
]

SKILLS = [
    ("Languages", "Python, SQL, PHP, JavaScript, TypeScript, Bash"),
    ("Data", "Pandas, NumPy, FME, Power BI (DAX), Tableau"),
    ("Databases", "Oracle, PostgreSQL, MySQL, MariaDB"),
    ("Backend &amp; web", "FastAPI, Node.js, React, Next.js, Leaflet.js, GeoServer"),
    ("DevOps &amp; cloud", "Docker, Git, GitHub, GitLab CI/CD, Linux, Azure (OpenAI, Machine Learning)"),
]

JOBS = [
    ("Senior Software Engineer — IMDEX", "Dec 2026 – Present", [
        "Joined the Data Mesh Platform team, building the shared platform that lets domain teams publish, discover and "
        "consume data as products.",
    ]),
    ("Business Systems Administrator (Data Analyst) — Health Support Services, WA Health", "Jun 2026 – Nov 2026", [
        "Designed and built a daily data feed that consolidates approved extended leave (30+ days) from three WA Health "
        "HR systems, so ICT can pause Microsoft 365 licences and park Teams numbers automatically. Wrote the business "
        "requirements and the leave-period logic, including working-day gap rules.",
        "Designed the GitHub organisation for a 12-analyst team: an eight-repository structure, topic tagging, and a "
        "version control strategy for Power BI using the text-based .pbip format. Took it from a shared-drive pilot to "
        "adoption, with an interactive onboarding guide and internal docs on GitHub Pages.",
        "Wrote SQL against Oracle HR data warehouses and built data models for workforce analytics, covering headcount, "
        "FTE, turnover, leave and recruitment.",
        "Automated data preparation, validation and refresh steps with Python, reducing manual handling and improving "
        "the reliability of recurring reporting.",
        "Built complex Power BI models and DAX for senior leadership and operational teams, and supported the team's "
        "reporting platforms and tools.",
    ]),
    ("Visualisation &amp; Software Engineer — Telekom Malaysia", "Mar 2024 – Jun 2025", [
        "Built data platforms in PHP, JavaScript and SQL that processed operational data from 3M+ customers, improving "
        "system stability and speeding up enterprise reporting.",
        "Automated data ingestion and validation workflows and integrated machine learning outputs into operational "
        "dashboards for network diagnostics.",
        "Applied version control, modular architecture and documentation standards to keep production systems "
        "maintainable and secure.",
        "Added validation logic, access controls and monitoring scripts to support high availability and regulatory "
        "compliance.",
        "Built real-time infrastructure web apps and dashboards with AmCharts and GeoServer, replacing manual reporting.",
    ]),
    ("Network Geospatial Visualisation Solution Engineer — Telekom Malaysia", "Mar 2022 – Mar 2024", [
        "Automated spatial data processing pipelines with FME and Bash, cutting manual effort for engineering and "
        "analytics teams.",
        "Deployed and managed GeoServer services and Tableau Server, providing secure, reliable access for internal users.",
        "Tuned PostgreSQL and MariaDB performance through indexing, query optimisation and schema restructuring for "
        "large mapping workloads.",
        "Built geospatial tools and dashboards with Power BI, Tableau and GeoServer for network planning.",
    ]),
]

PROJECTS = [
    ("HRPlus Operations Data Pipeline &amp; Dashboard (WA Health)",
     "Wrote SQL to extract HR service transactions from Oracle and transformed them into a Power BI data model. Encoded "
     "the business rules for backlog, queue ageing and service levels as reusable DAX measures, giving operations "
     "leaders one source of truth for form volumes, processing trends and SLA performance."),
    ("NurseWest Business Continuity Automation (WA Health)",
     "Python automation that extracts, transforms and delivers the data behind NurseWest's business continuity "
     "processes. Replaced manual data handling so operational and workforce outputs are produced reliably and on time."),
    ("DREAM (Data Repository for Exploratory Analysis and Management)",
     "A central data platform with automated ingestion and preprocessing pipelines behind a Python FastAPI service layer "
     "and a Next.js front end. Cut data retrieval from hours to minutes, serving analysts and engineers clean, "
     "analysis-ready datasets on demand."),
    ("NDM (Network Data Mart)",
     "A batch ETL data mart with cron-scheduled pipelines (PHP, JavaScript, MariaDB) ingesting and transforming millions "
     "of records a day into reporting tables. Fully automated reports that operational teams previously built by hand."),
    ("MSQoS (Mandatory Standards for Quality of Service)",
     "A regulatory data pipeline for MCMC reporting, with validation checks, monitoring scripts and secure data "
     "delivery. Achieved 100% on-time submissions and cut manual intervention by about 50%."),
    ("FIVE (Fibre Infrastructure Visualisation and Enhancement)",
     "A spatial data pipeline that ingests and stores GeoPackage datasets through FME and Bash, feeding ML-based "
     "shortest-path routing on a Leaflet web map. Improved route-planning accuracy by about 20%."),
]

EDUCATION = [
    "<b>Master of Data Science</b> — Universiti Teknologi MARA (UiTM), Malaysia, 2021–2022",
    "<b>Bachelor of Mechatronics Engineering (Honours)</b> — Universiti Teknikal Malaysia Melaka (UTeM), Malaysia, 2015–2019",
    "<b>Microsoft Certified: Azure AI Engineer Associate</b> — issued March 2026, expires March 2027",
]


def rule(weight=0.6, before=3, after=3):
    return HRFlowable(width="100%", thickness=weight, color=INK, spaceBefore=before, spaceAfter=after)


def bullets(items):
    return [Paragraph(text, BULLET, bulletText="•") for text in items]


def job(title, period, items):
    header = Table([[Paragraph(title, JOB), Paragraph(period, DATE)]], colWidths=[WIDTH - 100, 100])
    header.setStyle(TableStyle([
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))
    rows = bullets(items)
    # Never strand a job title at the bottom of a page.
    return [KeepTogether([header, rows[0]]), *rows[1:], Spacer(1, 4.5)]


def link(url, text):
    return f'<a href="{url}" color="{LINK}">{text}</a>'


story = [
    Paragraph("H A F I Y &nbsp; H A R I Z A N", NAME),
    Paragraph("Senior Software Engineer", ROLE),
    Paragraph(" &nbsp;·&nbsp; ".join([
        "+61 402 565 496", "Kewdale, Perth WA",
        '<a href="mailto:hafiyharizan@gmail.com">hafiyharizan@gmail.com</a>',
        link("https://hafiy.dev", "hafiy.dev"),
        link("https://www.linkedin.com/in/hafiyharizan/", "linkedin.com/in/hafiyharizan"),
    ]), CONTACT),
    rule(2, 6, 3),
    Paragraph("SUMMARY", HEAD), *[Paragraph(p, BODY) for p in SUMMARY], rule(),
    Paragraph("TECHNICAL SKILLS", HEAD), *[Paragraph(f"<b>{k}:</b> {v}", SKILL) for k, v in SKILLS], rule(),
    Paragraph("PROFESSIONAL EXPERIENCE", HEAD),
]
for entry in JOBS:
    story += job(*entry)
story += [
    rule(), PageBreak(), Paragraph("KEY PROJECTS", HEAD),
    *bullets(f"<b>{name}</b> — {text}" for name, text in PROJECTS),
    rule(), Paragraph("EDUCATION &amp; CERTIFICATION", HEAD), *bullets(EDUCATION),
]

# ReportLab frames add 6pt of padding, hence MARGIN - 6.
SimpleDocTemplate(
    str(OUT), pagesize=A4, leftMargin=MARGIN - 6, rightMargin=MARGIN - 6, topMargin=39, bottomMargin=39,
    title="Hafiy Harizan - CV", author="Hafiy Harizan", subject="Senior Software Engineer",
).build(story)
print(f"wrote {OUT}")
