Design and implement a small but realistic **Next.js** application intended to be used as a **QA technical assessment**.

The goal of this application is not feature richness, but to deliberately create a surface area that allows a QA engineer to demonstrate their ability to:

* Understand product requirements
* Write meaningful manual and automated test cases
* Test REST APIs
* Review and reason about unit tests
* Identify edge cases, gaps, and potential defects

### Application Overview

Build a simple web application that simulates a lightweight internal tool (for example: task management, user notes, or product catalog management). The domain is intentionally simple so the focus stays on quality, not complexity.

The application should include:

### Frontend

* A small UI built with **Next.js**
* At least 2–3 pages (for example: list view, details view, create/edit view)
* Basic client-side validation
* Clear user interactions such as creating, editing, deleting, or filtering data
* Intentional edge cases (for example: empty states, loading states, error states)

### Backend / API

* API routes implemented using **Next.js API routes**
* CRUD-style endpoints
* Proper HTTP status codes
* Basic error handling (both expected and unexpected errors)
* Simple in-memory or mock data storage is acceptable

### Testing Artifacts

Include:

* A small set of **unit tests** (some good, some intentionally flawed or incomplete)
* At least one API endpoint that is under-tested or incorrectly tested
* Minimal documentation describing what the app is supposed to do (not how it’s implemented)

### Intentional Imperfections

This is critical: the application should **not be perfect**.
Intentionally include:

* Missing test coverage
* Ambiguous requirements
* Edge cases that are not handled
* Minor logical bugs or inconsistent behavior
* Tests that pass but do not truly validate correctness

### What the QA Candidate Is Expected to Do

The application should allow a QA candidate to:

* Analyze requirements and clarify assumptions
* Write comprehensive test cases (manual and/or automated)
* Test APIs independently from the UI
* Review existing unit tests and identify weaknesses
* Propose improvements to test strategy and coverage
* Spot bugs, inconsistencies, and risks

### Constraints

* Keep the application small and understandable within a short time
* Focus on quality and testability, not visual design
* Clear structure and readable code are preferred over completeness

### Deliverable

Provide the complete Next.js application with:

* Source code
* Tests
* A short README describing the app’s intended behavior and known limitations

The final result should feel like a real-world codebase a QA engineer might inherit on their first day at a company.

