# Interactive CV Page Data And Feature Plan

This document tracks the local Vite design lab only. It does not choose final
production architecture, CMS, auth, backend runtime, live AI, or deployment.

## Global Data Model

- Current modules: `siteMeta`, `navigationItems`, `homepageHighlights`,
  `modelThemes`, `assessmentPages`, `projectCards`, `projectCaseStudies`,
  `timelineEvents`, `stackItems`, `operatingPrinciples`, `featurePlans`,
  `contentRisks`.
- Shared metadata: confidence, sensitivity, redaction status, source status,
  verification status, evidence type, tags, display notes, public-safe summary.
- Publication rule: public UI must distinguish public-safe, summary-only,
  needs-redaction, and internal material.

## `/` Home

- Current prototype features: executive proposition, assessment entry point,
  proof-layer panels, featured project evidence, recent-build timeline signal,
  contact-status path.
- Planned later features: reviewed hero copy, selected media/asset treatment,
  stronger public CTA once contact route is approved.
- Deferred production features: CMS-backed content, analytics, production SEO.
- Data required: homepage highlights, assessment summaries, project cards,
  timeline events, site metadata.
- Content needed from Jakob: final proposition, reviewed profile summary,
  approved next-action/contact language.
- Risks: generic availability copy, unsupported public claims, over-polished
  draft evidence.
- Future migration candidates: production framework, content source, public
  URL strategy.

## `/ai` AI Assessment Index

- Current prototype features: methodology note, static/read-only warning,
  four model cards, source/caution metadata, model accent system.
- Planned later features: source-report references, final transcript status,
  richer comparison between the four assessment lenses.
- Deferred production features: managed content editing, search/filter.
- Data required: assessment pages, model themes, content risk notes.
- Content needed from Jakob: final saved reports and approved methodology copy.
- Risks: vendor endorsement implication, model authority overclaiming.
- Future migration candidates: build-time content source for transcript records.

## `/ai/:model` Model Assessment

- Current prototype features: model-specific dossier, prompt context, assistant
  response, takeaways, metadata, caution note, read-only composer.
- Planned later features: related project/tool evidence links after curation.
- Deferred production features: dynamic route generation from production content.
- Data required: assessment pages, model themes, related project ids, stack ids.
- Content needed from Jakob: final prompt excerpts, final assistant responses,
  approved caution notes.
- Risks: live-chat implication, vendor-logo mimicry, unverified transcript claims.
- Future migration candidates: generated static pages from content records.

## `/projects` Project Index

- Current prototype features: evidence-led cards with status, category,
  confidence, sensitivity, verification, and redaction state.
- Planned later features: filters by category, status, maturity, and sensitivity.
- Deferred production features: public case-study media and deep search.
- Data required: project cards, evidence chips, content risks.
- Content needed from Jakob: final public project list and publication boundary.
- Risks: summary-only work reading as public proof; unsupported outcome language.
- Future migration candidates: typed content records and public asset storage.

## `/projects/:slug` Project Detail

- Current prototype features: problem, role, contribution, approach,
  architecture, trade-offs, outcome/current state, public/redaction boundary,
  related tools/principles, optional timeline.
- Planned later features: reviewed evidence references and visual proof assets.
- Deferred production features: rich media case studies and public source links.
- Data required: project case studies, stack items, operating principles,
  timeline events.
- Content needed from Jakob: approved details for each case study, public-safe
  screenshots or source references.
- Risks: commercial/internal material, redaction misses, inflated role or impact.
- Future migration candidates: structured case-study schema.

## `/stack` Stack

- Current prototype features: grouped tool domains, current/evaluated/planned
  maturity, evidence metadata, colour-coded domain cards.
- Planned later features: relation mapping from tools to projects and principles.
- Deferred production features: skill matrix, versioned evidence snapshots.
- Data required: stack items, project/tool relationships.
- Content needed from Jakob: confirmed current use vs evaluated or planned use.
- Risks: implying production use for tools that are only evaluated.
- Future migration candidates: structured skills and evidence taxonomy.

## `/my-brain` Operating Style

- Current prototype features: operating principles, delegation boundaries,
  human review stance, related project references.
- Planned later features: examples attached to each principle after review.
- Deferred production features: interactive explainer or expandable playbook.
- Data required: operating principles, project case studies.
- Content needed from Jakob: reviewed examples and preferred tone.
- Risks: sounding like a manifesto, overusing internal labels, unsupported
  self-description.
- Future migration candidates: public operating-principles content collection.

## `/about` About

- Current prototype features: concise career-transition framing, next-role
  framing, learning/build timeline, link to contact/project evidence.
- Planned later features: final human narrative and CV-aligned copy.
- Deferred production features: downloadable public CV and profile image if
  approved.
- Data required: site metadata, timeline events.
- Content needed from Jakob: final career story, preferred role targets, public
  biography boundaries.
- Risks: generic career-copy cliches, unsupported personal claims.
- Future migration candidates: profile content record.

## `/contact` Contact

- Current prototype features: safe contact placeholders, disabled/configuration
  states, no fake email or dead links pretending to work.
- Planned later features: verified email route, LinkedIn URL, GitHub URL, CV
  download path.
- Deferred production features: contact form or scheduling flow.
- Data required: site metadata and approved public profile links.
- Content needed from Jakob: real public contact details and CV file.
- Risks: fake contact details, stale links, publishing private email too early.
- Future migration candidates: static contact config.

## Content Still Needed

- Final source reports for the four assessment pages.
- Approved public contact links.
- Reviewed project case-study list.
- Public-safe screenshots or repo links.
- Final biography and next-role positioning.

## Redaction And Publication Risks

- Helix/commercial/internal material must remain summary-only or non-public.
- Numeric outcomes must remain absent until verified and approved.
- Model names must not look like vendor endorsement.
- Local machine, credential, host, or operational details must not be published.
