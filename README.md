# CampusCare — Intelligent Campus Grievance Redressal & SLA Analytics System

CampusCare is a full-stack web-based campus grievance redressal, service-level tracking, and institutional analytics platform built with **Python (Flask)**, **PostgreSQL (Psycopg 3)**, and **Scikit-Learn**. It provides a centralized, role-based portal for verified students, administrators, and Grievance Committee members to submit, triage, corroborate, escalate, and resolve campus complaints.

## Key Features

### Student Portal
- **Roster-Verified Registration:** Validates student sign-ups against the pre-approved college roster (`approved_students`) with row-level locking and security audit logging.
- **Intelligent Complaint Submission:** Automatically routes grievances to the responsible department, assigns calibrated priority tiers (`High`, `Medium`, `Low`), and sets enforceable SLA deadlines (`48h`, `96h`, `168h`).
- **24-Hour Duplicate Detection & Upvoting:** Checks active same-category tickets using TF-IDF bigram cosine similarity (with keyword-overlap fallback) so students can upvote and subscribe to existing issues instead of creating duplicates.
- **Escalation Appeals & Audit Timeline:** Track status updates, admin remarks, AI insights, and submit formal escalation appeals to the Grievance Committee.

### Administrator Portal
- **Operations & SLA Tracker:** Search and filter complaints by title, reference ID, student, department, status, or category.
- **Dynamic SLA Breach Risk Scoring (0–100):** Evaluates elapsed SLA window time, priority weight, peer upvotes, and active escalations to highlight `OVERDUE` and high-risk tickets.
- **Active Unresolved Surge Detection:** Compares active unresolved complaints from the past 24 hours against a 14-day rolling baseline to surface emerging campus outages and top trending keywords.
- **Escalation Review & Direct Referral:** Review student escalation appeals or refer complex cases directly to active Grievance Committee members.

### Grievance Committee Portal
- **Role-Isolated Review Workspace:** View assigned escalations with complete complaint context and chronological audit history.
- **Governed State Machine:** Transition cases through `Pending` → `Referred to Committee` → `Under Review` → `Decision Issued` → `Closed`, enforcing corrective action verification (`action_completed`) before closing `Action Required` rulings.

### Analytics & Reporting Dashboard
- Live KPI cards (Total, Resolved, Pending/In Progress, and Resolution Rate)
- Active unresolved surge anomaly alerts with multiplier and z-score metrics
- Interactive Chart.js visualizations (Status Doughnut, Category Bar, and 6-Month Historical Trend Line) with dark/light theme synchronization

## Technologies Used

- **Backend:** Python 3, Flask, Gunicorn
- **Database:** PostgreSQL, Psycopg 3 (`psycopg[binary]`)
- **Machine Learning & NLP:** Scikit-Learn (`TfidfVectorizer`, `MultinomialNB`, `cosine_similarity`) with deterministic regex fallbacks
- **Security & Rate Limiting:** Werkzeug password hashing, session-based RBAC, Flask-Limiter (`429` protection), and `security_audit_logs`
- **Frontend:** HTML5, CSS3, Bootstrap 5, Jinja2, Chart.js v4.4.1 (with Light/Dark mode support)

## Project Structure

```text
CampusCare/
├── app.py
├── Procfile
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   ├── base.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── new_complaint.html
│   ├── complaint_detail.html
│   ├── admin_dashboard.html
│   ├── admin_analytics.html
│   ├── committee_dashboard.html
│   └── 429.html
└── static/
    ├── css/
    │   ├── style.css
    │   └── modern-ui.css
    └── js/
        └── modern-ui.js