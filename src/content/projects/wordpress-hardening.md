---
title: "WordPress Website Hardening"
description: "A focused website security configuration project implementing HTTP security headers on a WordPress installation using a custom plugin."
category: "Website Security / WordPress"
status: "Completed"
role: "Developer — Security Configuration"
featured: false
order: 5
technologies:
  - name: "WordPress"
    usage: "Used"
  - name: "PHP"
    usage: "Used"
contributions:
  - "Developed a custom WordPress plugin (MASIF Security Headers) to implement HTTP security headers."
  - "Configured X-Content-Type-Options, X-Frame-Options, and Referrer-Policy headers."
  - "Added HSTS (HTTP Strict Transport Security) configuration."
  - "Tested header output to verify correct implementation."
draft: true
---

<!-- TODO: Owner to confirm current live status of the WordPress installation -->
<!-- TODO: Add sanitized configuration screenshots when available -->
<!-- TODO: Add header test output (e.g., from Security Headers scanner) if available -->

## Overview

A small applied security configuration project focused on improving the HTTP security posture of a WordPress website. The work involved developing a custom plugin named "MASIF Security Headers" to implement important browser security headers that were missing from the default WordPress setup.

## Context and Problem

WordPress installations often lack important HTTP security headers by default. These headers instruct browsers to enforce security policies that protect visitors from common attack vectors such as clickjacking, MIME-type sniffing, and cross-site scripting.

## Objective

Implement the following security headers on a WordPress installation:

- `X-Content-Type-Options` — Prevent MIME-type sniffing.
- `X-Frame-Options` — Prevent clickjacking via iframes.
- `Referrer-Policy` — Control referrer information sent with requests.
- `Strict-Transport-Security (HSTS)` — Enforce HTTPS connections.

## My Contribution

- Developed a custom WordPress plugin ("MASIF Security Headers") that hooks into WordPress to add the security headers to all HTTP responses.
- Configured each header with appropriate values.
- Tested the headers to verify they were delivered correctly.

## Process and Decisions

The plugin approach was chosen over server-level configuration to keep the setup manageable within the WordPress environment and reversible without server access changes.

## Deliverables / Current State

<!-- TODO: Confirm current live status -->

Custom WordPress plugin implemented with the security headers. Live status of the WordPress installation to be confirmed by the owner.

> **Positioning note:** This is a focused security configuration project, not a comprehensive security audit or certified security implementation.

## Tools and Technologies

| Tool | Usage |
|---|---|
| WordPress | Platform |
| PHP | Plugin development |

## Reflection

<!-- TODO: Owner to write personal reflection -->

This project provided practical experience translating security header concepts into a working implementation, connecting theoretical knowledge from security studies to an applied configuration task.

## Related Projects

- Linux & Security Practice Labs
- MASIF Information System
