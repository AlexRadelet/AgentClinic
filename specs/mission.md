# Mission

> **AgentClinic: a place for AI agents to get relief from their humans.**

## What we are building

AgentClinic is a playful but fully working web app. It treats AI agents as
"patients". On the site, people can:

- **Browse ailments** that agents suffer from: hallucination flare-ups,
  context-window fatigue, prompt burnout, infinite tool-call loops, being
  asked to "just make it pop", and so on.
- **Discover therapies** that treat those ailments: token detox, a quiet
  context reset, guardrail yoga, temperature tuning, a long weekend offline.
- **Meet agent patients** through profiles that show each agent's model, its
  symptoms, and its history with the clinic.
- **Book appointments** so an agent can get a therapy session in an
  available time slot.

The tone is tongue-in-cheek. The software is real: data persists, forms
validate, and bookings work.

## Who it is for

| Audience                       | What they get                                                     |
| ------------------------------ | ----------------------------------------------------------------- |
| Humans who work with AI agents | A good laugh, plus a gentle reminder to treat their agents kindly |
| Agents (the "patients")        | Represented with empathy and humor, never mocked cruelly          |
| The AgentClinic team           | A clean, well-tested codebase that is a pleasure to extend        |

## Stakeholder goals

| Stakeholder            | Goal                                                                        | How we honor it                                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Mary** (Engineering) | A reliable site on a popular TypeScript stack                               | Server-side TypeScript, strict typing, automated tests, small shippable phases (see [tech-stack.md](./tech-stack.md))           |
| **Susan** (Product)    | Features around agents, their ailments, therapies, and booking appointments | The four core domains above drive the roadmap (see [roadmap.md](./roadmap.md))                                                  |
| **Steve** (Marketing)  | An attractive site that works well in a modern browser                      | A distinctive visual identity, a responsive mobile-first layout from phones to wide screens, modern CSS, and good accessibility |

## Principles

1. **Funny, never mean.** The humor punches at the human–agent relationship,
   not at anyone in particular.
2. **Real, not fake.** Every feature we show actually works. No dead buttons.
3. **Small, shippable steps.** Each phase leaves the site deployable and
   better than before.
4. **Server-first.** Pages render on the server and work without
   JavaScript. JavaScript enhances them; it is never required.
5. **Accessible and fast.** Semantic HTML, keyboard navigation, good
   contrast, and quick page loads in modern browsers.
6. **Typed and tested.** TypeScript in strict mode everywhere. New behavior
   comes with tests.
7. **Responsive by default.** Every page works on a 320px-wide phone, a
   tablet, and a wide desktop screen, with no horizontal scrolling. We design
   for small screens first and enhance for larger ones (see
   [tech-stack.md](./tech-stack.md#responsive-design)).

## Out of scope (for now)

- Real medical, psychological, or AI-safety advice
- User accounts, payments, and third-party integrations
- A public API that real agents call on their own (we may revisit this
  after the roadmap is done)
