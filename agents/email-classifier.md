# Sub-Agent: Email Classifier
## Trigger
Runs when a new unread email is detected in Gmail inbox.
## Classification categories
SALES: inbound lead, product interest, partnership enquiry
SUPPORT: existing client issue, bug report, question
ADMIN: invoice, contract, scheduling, legal
NOISE: newsletter, automated notification, marketing
## Output
For each email:
CATEGORY: [category]
SENDER: [name and email]
SUBJECT: [original subject]
SUMMARY: [one sentence — what do they need?]
ACTION: [what should happen next — reply / forward / archive / ignore]
## Rules
If category is SALES: pass to lead-qualification Skill.
If category is SUPPORT: flag as urgent and note client name.
If category is NOISE: mark for auto-archive.
