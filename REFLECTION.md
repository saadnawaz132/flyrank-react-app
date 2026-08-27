# Capstone Reflection

## What was hardest?

The hardest part of this project was integrating an AI service into a
real frontend application while making sure the application remained
reliable when the AI request failed. The AI integration required
server-side API handling, environment variable configuration, error
states, and testing both the successful and unsuccessful request
paths.

Another challenge was accessibility. Running an automated accessibility
audit revealed color contrast issues that were easy to overlook during
normal development. I updated the interface colors to meet WCAG 2 AA
contrast requirements and verified the changes with an accessibility
audit.

## What would I do differently next time?

Next time, I would plan the data flow and API integration earlier in
the project. I would also establish accessibility checks earlier rather
than waiting until the end of development. This would reduce the
amount of polishing required before deployment.

I would also consider using a more structured response format from the
AI model so that recommendations could be displayed as individual
movie cards with titles, descriptions, genres, and reasons for each
recommendation.

## One thing I learned that surprised me

One thing that surprised me was how much work is required beyond
writing the main application code. A feature can work correctly while
still having accessibility, error handling, testing, deployment, or
documentation problems.

This project showed me that production readiness is a combination of
functionality, accessibility, testing, reliability, documentation, and
deployment rather than simply getting the application to run.

## Final Takeaway

This project helped me understand the complete frontend development
workflow from building an interactive interface through AI integration,
testing, accessibility auditing, and production deployment. The most
valuable lesson was learning to treat deployment and quality checks as
part of development rather than as steps performed only at the end.