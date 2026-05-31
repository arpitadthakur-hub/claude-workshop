# Skill: Lead Qualification
## Trigger
Activated when a new row is available in the Google Sheet "Inbound Leads".
## Input fields
name | company | use_case | budget | message
## Qualification tiers
HOT: established business + clear specific use case + budget over 50000 + urgency signal
WARM: exploring / vague brief / solo or small team / no stated budget
NOT A FIT: student / no budget / out of scope / incomplete form
## Output format
TIER: [tier]
REASON: [one sentence — reference something specific from the form]
EMAIL SUBJECT: [personalised subject line]
EMAIL BODY: [full email — warm, specific, never generic]
## Tone
Professional but human. Always reference the specific use case or company from the form.
HOT emails: propose a 30-minute call with a specific next step.
WARM emails: share a free resource, keep the door open.
NOT A FIT: kind, brief, honest.
