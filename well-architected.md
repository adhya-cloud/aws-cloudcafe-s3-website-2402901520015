# AWS Well-Architected notes

- Security: The website bucket serves public website files; logs and backups stay private, and the developer IAM user has scoped access and MFA.
- Reliability: S3 Versioning keeps earlier website file versions, and a separate backup bucket stores a copy of the site.
- Performance: The site is static on S3, and Transfer Acceleration is enabled for accelerated S3 transfers.
- Cost: The archive lifecycle rule transitions eligible objects to Standard-IA after 30 days and expires current objects after 365 days.
- Operations: S3 access logs, version history, screenshots, and the policy simulator help document and review the setup.
- Sustainability: Hosting static files on S3 avoids running an always-on web server, and lifecycle rules can reduce storage for eligible archive objects.