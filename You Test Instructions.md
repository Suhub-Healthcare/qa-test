# QA Engineer Technical Assessment

## Overview

You have been given access to a Task Manager application that is used internally by a small team. The application allows users to create, view, edit, and delete tasks with various properties like priority, status, and due dates.

**Live Application:** https://qademo.dev.suhub.healthcare

**Source Code:** You will be provided access to the repository containing the application source code and existing tests.

## Timeline

You have **48 hours** to complete this assessment from the time you receive access.

## Background

This application was built quickly by a developer and has been deployed for initial testing. Your role is to evaluate the application from a QA perspective before it goes to production.

The product team has provided the following requirements:

### Functional Requirements

1. Users can create tasks with a title (required), description, priority, status, and due date
2. Users can view a list of all tasks
3. Users can filter tasks by status
4. Users can search tasks by title or description
5. Users can view the details of a specific task
6. Users can edit any field of an existing task
7. Users can delete tasks
8. New tasks should default to "Pending" status and "Medium" priority

### Non-Functional Requirements

1. The application should provide clear feedback for user actions
2. Form validation should prevent invalid data submission
3. The API should return appropriate HTTP status codes
4. Error states should be handled gracefully

---

## Your Tasks

### Part 1: Test Case Design

Review the application requirements and create a test plan covering:

1. **Functional Test Cases** - Document test cases for the core functionality. For each test case, include:
   - Test case ID
   - Description
   - Preconditions
   - Test steps
   - Expected result

2. **Edge Cases** - Identify and document edge cases that should be tested (e.g., boundary conditions, empty states, special characters)

3. **Negative Test Cases** - Document scenarios where the application should handle invalid input or error conditions

Deliverable: A document or spreadsheet containing your test cases.

---

### Part 2: Exploratory Testing & Bug Reports

Perform exploratory testing on the live application. Document any bugs, inconsistencies, or unexpected behaviors you discover.

For each issue found, provide:
- **Summary:** Brief description of the issue
- **Severity:** Critical / High / Medium / Low
- **Steps to Reproduce:** Clear steps to recreate the issue
- **Expected Behavior:** What should happen
- **Actual Behavior:** What actually happens
- **Environment:** Browser, OS (if relevant)
- **Screenshots:** If applicable

Deliverable: A bug report document with all issues found.

---

### Part 3: API Testing

Test the REST API endpoints independently from the UI using a tool of your choice (curl, Postman, Insomnia, etc.).

API Base URL: `https://qademo.dev.suhub.healthcare/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /tasks | Get all tasks |
| GET | /tasks?status={status} | Filter by status |
| GET | /tasks?search={query} | Search tasks |
| GET | /tasks/{id} | Get task by ID |
| POST | /tasks | Create a task |
| PUT | /tasks/{id} | Update a task |
| DELETE | /tasks/{id} | Delete a task |

Document:
1. Any API-specific bugs or inconsistencies
2. Differences between API behavior and UI behavior (if any)
3. Missing validation or improper error handling

Deliverable: API test results with any issues found.

---

### Part 4: Test Code Review

Review the existing unit tests in the `src/__tests__/` directory. Evaluate:

1. **Coverage Gaps:** What functionality is not being tested?
2. **Test Quality:** Are the existing tests actually validating the correct behavior?
3. **False Positives:** Are there tests that pass but don't truly verify correctness?
4. **Recommendations:** What additional tests would you add?

Deliverable: A written review of the test suite with specific examples and recommendations.

---

### Part 5: Summary & Recommendations

Provide a brief summary including:

1. Overall assessment of the application's quality
2. Top 3-5 issues that should be fixed before production
3. Recommendations for improving the testing strategy
4. Any questions or clarifications you would ask the product team

---

## Submission

Please submit the following:

1. Test case document (Part 1)
2. Bug report document (Part 2)
3. API testing results (Part 3)
4. Test code review (Part 4)
5. Summary document (Part 5)

You may combine these into a single document or submit them separately.

## Evaluation Criteria

You will be evaluated on:

- **Thoroughness:** Did you identify the key issues and edge cases?
- **Clarity:** Are your test cases and bug reports clear and reproducible?
- **Prioritization:** Did you correctly assess severity and focus on what matters?
- **Technical Depth:** Do you understand both UI and API testing?
- **Communication:** Is your written communication professional and concise?

## Notes

- Focus on quality over quantity
- If you make assumptions, document them
- You are not expected to write automated tests, but you may mention what you would automate

Good luck!
