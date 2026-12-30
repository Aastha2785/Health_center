# Health Centre Management Platform

A web platform for digitising outpatient visits, medicine records, health-centre summaries, and trend alerts.

## Current state

The `web` folder contains an early UI preview for the admin login and dashboard. It does not yet authenticate users or connect to a database. Do not enter real patient information into this preview.

## Planned architecture

- Next.js and TypeScript for the web application
- PostgreSQL for patient, visit, and medicine records
- Server-side admin authentication
- Python analytics module when the core record workflow is in place

## Run the current preview

Open `web/index.html` in a browser. The login form is a visual placeholder and does not verify credentials.

## Patient data and Git

Scanned source records, spreadsheets, database files, and environment secrets are excluded by `.gitignore`. Keep patient records outside the repository.
