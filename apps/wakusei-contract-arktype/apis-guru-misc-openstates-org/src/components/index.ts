import { type } from 'arktype'

export const AltIdentifierSchema = type({ identifier: 'string', scheme: 'string' })

export type AltIdentifierSchema = typeof AltIdentifierSchema.infer

export const AltNameSchema = type({ name: 'string', note: 'string' })

export type AltNameSchema = typeof AltNameSchema.infer

export const BillAbstractSchema = type({ abstract: 'string', note: 'string' })

export type BillAbstractSchema = typeof BillAbstractSchema.infer

export const OrganizationSchema = type({ classification: 'string', id: 'string', name: 'string' })

export type OrganizationSchema = typeof OrganizationSchema.infer

export const BillActionSchema = type({
  classification: 'string[]',
  date: 'string',
  description: 'string',
  order: 'number.integer',
  organization: OrganizationSchema,
})

export type BillActionSchema = typeof BillActionSchema.infer

export const BillDocumentLinkSchema = type({ media_type: 'string', url: 'string' })

export type BillDocumentLinkSchema = typeof BillDocumentLinkSchema.infer

export const BillDocumentOrVersionSchema = type({
  date: 'string',
  links: type(BillDocumentLinkSchema).array(),
  note: 'string',
})

export type BillDocumentOrVersionSchema = typeof BillDocumentOrVersionSchema.infer

export const JurisdictionClassificationSchema = type(
  "'state' | 'municipality' | 'country'",
).describe('An enumeration.')

export type JurisdictionClassificationSchema = typeof JurisdictionClassificationSchema.infer

export const CompactJurisdictionSchema = type({
  classification: JurisdictionClassificationSchema,
  id: 'string',
  name: 'string',
})

export type CompactJurisdictionSchema = typeof CompactJurisdictionSchema.infer

export const BillIdentifierSchema = type({ identifier: 'string' })

export type BillIdentifierSchema = typeof BillIdentifierSchema.infer

export const BillTitleSchema = type({ note: 'string', title: 'string' })

export type BillTitleSchema = typeof BillTitleSchema.infer

export const RelatedBillSchema = type({
  identifier: 'string',
  legislative_session: 'string',
  relation_type: 'string',
})

export type RelatedBillSchema = typeof RelatedBillSchema.infer

export const LinkSchema = type({ note: 'string', url: 'string' })

export type LinkSchema = typeof LinkSchema.infer

export const OrgClassificationSchema = type(
  "'legislature' | 'executive' | 'lower' | 'upper' | 'government'",
).describe('An enumeration.')

export type OrgClassificationSchema = typeof OrgClassificationSchema.infer

export const CurrentRoleSchema = type({
  'district?': 'string | number.integer',
  'division_id?': 'string',
  org_classification: OrgClassificationSchema,
  title: 'string',
})

export type CurrentRoleSchema = typeof CurrentRoleSchema.infer

export const CompactPersonSchema = type({
  'current_role?': CurrentRoleSchema,
  id: 'string',
  name: 'string',
  party: 'string',
})

export type CompactPersonSchema = typeof CompactPersonSchema.infer

export const BillSponsorshipSchema = type({
  classification: 'string',
  entity_type: 'string',
  name: 'string',
  'organization?': OrganizationSchema,
  'person?': CompactPersonSchema,
  primary: 'boolean',
})

export type BillSponsorshipSchema = typeof BillSponsorshipSchema.infer

export const VoteCountSchema = type({ option: 'string', value: 'number.integer' })

export type VoteCountSchema = typeof VoteCountSchema.infer

export const PersonVoteSchema = type({
  option: 'string',
  'voter?': CompactPersonSchema,
  voter_name: 'string',
})

export type PersonVoteSchema = typeof PersonVoteSchema.infer

export const VoteEventSchema = type({
  counts: type(VoteCountSchema).array(),
  extras: type({}),
  id: 'string',
  identifier: 'string',
  'motion_classification?': 'string[]',
  motion_text: 'string',
  organization: OrganizationSchema,
  result: 'string',
  sources: type(LinkSchema).array(),
  start_date: 'string',
  votes: type(PersonVoteSchema).array(),
})

export type VoteEventSchema = typeof VoteEventSchema.infer

export const BillSchema = type({
  'abstracts?': type(BillAbstractSchema).array(),
  'actions?': type(BillActionSchema).array(),
  'classification?': 'string[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'documents?': type(BillDocumentOrVersionSchema).array(),
  'extras?': type({}),
  'first_action_date?': 'string',
  from_organization: OrganizationSchema,
  id: 'string',
  identifier: 'string',
  jurisdiction: CompactJurisdictionSchema,
  'latest_action_date?': 'string',
  'latest_action_description?': 'string',
  'latest_passage_date?': 'string',
  openstates_url: 'string',
  'other_identifiers?': type(BillIdentifierSchema).array(),
  'other_titles?': type(BillTitleSchema).array(),
  'related_bills?': type(RelatedBillSchema).array(),
  session: 'string',
  'sources?': type(LinkSchema).array(),
  'sponsorships?': type(BillSponsorshipSchema).array(),
  'subject?': 'string[]',
  title: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'versions?': type(BillDocumentOrVersionSchema).array(),
  'votes?': type(VoteEventSchema).array(),
})

export type BillSchema = typeof BillSchema.infer

export const BillIncludeSchema = type(
  "'sponsorships' | 'abstracts' | 'other_titles' | 'other_identifiers' | 'actions' | 'sources' | 'documents' | 'versions' | 'votes' | 'related_bills'",
).describe('An enumeration.')

export type BillIncludeSchema = typeof BillIncludeSchema.infer

export const PaginationMetaSchema = type({
  max_page: 'number.integer',
  page: 'number.integer',
  per_page: 'number.integer',
  total_items: 'number.integer',
})

export type PaginationMetaSchema = typeof PaginationMetaSchema.infer

export const BillListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(BillSchema).array(),
})

export type BillListSchema = typeof BillListSchema.infer

export const BillSortOptionSchema = type(
  "'updated_asc' | 'updated_desc' | 'first_action_asc' | 'first_action_desc' | 'latest_action_asc' | 'latest_action_desc'",
).describe('An enumeration.')

export type BillSortOptionSchema = typeof BillSortOptionSchema.infer

export const PostSchema = type({
  division_id: 'string',
  label: 'string',
  maximum_memberships: 'number.integer',
  role: 'string',
})

export type PostSchema = typeof PostSchema.infer

export const ChamberSchema = type({
  classification: 'string',
  'districts?': type(PostSchema).array(),
  id: 'string',
  name: 'string',
})

export type ChamberSchema = typeof ChamberSchema.infer

export const CommitteeClassificationSchema = type("'committee' | 'subcommittee'").describe(
  'An enumeration.',
)

export type CommitteeClassificationSchema = typeof CommitteeClassificationSchema.infer

export const CommitteeMembershipSchema = type({
  'person?': CompactPersonSchema,
  person_name: 'string',
  role: 'string',
})

export type CommitteeMembershipSchema = typeof CommitteeMembershipSchema.infer

export const CommitteeSchema = type({
  classification: CommitteeClassificationSchema,
  extras: type({}),
  id: 'string',
  'links?': type(LinkSchema).array(),
  'memberships?': type(CommitteeMembershipSchema).array(),
  name: 'string',
  'other_names?': type(AltNameSchema).array(),
  parent_id: 'string',
  'sources?': type(LinkSchema).array(),
})

export type CommitteeSchema = typeof CommitteeSchema.infer

export const CommitteeIncludeSchema = type("'memberships' | 'links' | 'sources'").describe(
  'An enumeration.',
)

export type CommitteeIncludeSchema = typeof CommitteeIncludeSchema.infer

export const CommitteeListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(CommitteeSchema).array(),
})

export type CommitteeListSchema = typeof CommitteeListSchema.infer

export const CompactBillSchema = type({
  id: 'string',
  identifier: 'string',
  session: 'string',
  title: 'string',
})

export type CompactBillSchema = typeof CompactBillSchema.infer

export const CompactVoteEventSchema = type({ id: 'string', motion_text: 'string' })

export type CompactVoteEventSchema = typeof CompactVoteEventSchema.infer

export const DataExportSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  data_type: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string',
})

export type DataExportSchema = typeof DataExportSchema.infer

export const EventMediaSchema = type({
  classification: 'string',
  date: 'string',
  links: type(LinkSchema).array(),
  note: 'string',
  offset: 'number.integer',
})

export type EventMediaSchema = typeof EventMediaSchema.infer

export const EventRelatedEntitySchema = type({
  'bill?': CompactBillSchema,
  entity_type: 'string',
  name: 'string',
  note: 'string',
  'organization?': OrganizationSchema,
  'person?': CompactPersonSchema,
  'vote?': CompactVoteEventSchema,
})

export type EventRelatedEntitySchema = typeof EventRelatedEntitySchema.infer

export const EventAgendaItemSchema = type({
  classification: 'string[]',
  description: 'string',
  extras: type({}),
  media: type(EventMediaSchema).array(),
  notes: 'string[]',
  order: 'number.integer',
  related_entities: type(EventRelatedEntitySchema).array(),
  subjects: 'string[]',
})

export type EventAgendaItemSchema = typeof EventAgendaItemSchema.infer

export const EventDocumentSchema = type({
  classification: 'string',
  date: 'string',
  links: type(LinkSchema).array(),
  note: 'string',
})

export type EventDocumentSchema = typeof EventDocumentSchema.infer

export const EventLocationSchema = type({ name: 'string', url: 'string' })

export type EventLocationSchema = typeof EventLocationSchema.infer

export const EventParticipantSchema = type({
  entity_type: 'string',
  name: 'string',
  note: 'string',
  'organization?': OrganizationSchema,
  'person?': CompactPersonSchema,
})

export type EventParticipantSchema = typeof EventParticipantSchema.infer

export const EventSchema = type({
  'agenda?': type(EventAgendaItemSchema).array(),
  all_day: 'boolean',
  classification: 'string',
  deleted: 'boolean',
  description: 'string',
  'documents?': type(EventDocumentSchema).array(),
  end_date: 'string',
  id: 'string',
  jurisdiction: CompactJurisdictionSchema,
  'links?': type(LinkSchema).array(),
  'location?': EventLocationSchema,
  'media?': type(EventMediaSchema).array(),
  name: 'string',
  'participants?': type(EventParticipantSchema).array(),
  'sources?': type(LinkSchema).array(),
  start_date: 'string',
  status: 'string',
  upstream_id: 'string',
})

export type EventSchema = typeof EventSchema.infer

export const EventIncludeSchema = type(
  "'links' | 'sources' | 'media' | 'documents' | 'participants' | 'agenda'",
).describe('An enumeration.')

export type EventIncludeSchema = typeof EventIncludeSchema.infer

export const EventListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(EventSchema).array(),
})

export type EventListSchema = typeof EventListSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const RunPlanSchema = type({
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  success: 'boolean',
})

export type RunPlanSchema = typeof RunPlanSchema.infer

export const LegislativeSessionSchema = type({
  classification: 'string',
  'downloads?': type(DataExportSchema).array(),
  end_date: 'string',
  identifier: 'string',
  name: 'string',
  start_date: 'string',
})

export type LegislativeSessionSchema = typeof LegislativeSessionSchema.infer

export const JurisdictionSchema = type({
  classification: JurisdictionClassificationSchema,
  'division_id?': 'string',
  id: 'string',
  latest_bill_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  latest_people_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'latest_runs?': type(RunPlanSchema).array(),
  'legislative_sessions?': type(LegislativeSessionSchema).array(),
  name: 'string',
  'organizations?': type(ChamberSchema).array(),
  url: 'string',
})

export type JurisdictionSchema = typeof JurisdictionSchema.infer

export const JurisdictionIncludeSchema = type(
  "'organizations' | 'legislative_sessions' | 'latest_runs'",
).describe('An enumeration.')

export type JurisdictionIncludeSchema = typeof JurisdictionIncludeSchema.infer

export const JurisdictionListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(JurisdictionSchema).array(),
})

export type JurisdictionListSchema = typeof JurisdictionListSchema.infer

export const OfficeSchema = type({
  'address?': 'string',
  'classification?': 'string',
  'fax?': 'string',
  name: 'string',
  'voice?': 'string',
})

export type OfficeSchema = typeof OfficeSchema.infer

export const PersonSchema = type({
  birth_date: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'current_role?': CurrentRoleSchema,
  death_date: 'string',
  email: 'string',
  extras: type({}),
  family_name: 'string',
  gender: 'string',
  given_name: 'string',
  id: 'string',
  image: 'string',
  jurisdiction: CompactJurisdictionSchema,
  'links?': type(LinkSchema).array(),
  name: 'string',
  'offices?': type(OfficeSchema).array(),
  openstates_url: 'string',
  'other_identifiers?': type(AltIdentifierSchema).array(),
  'other_names?': type(AltNameSchema).array(),
  party: 'string',
  'sources?': type(LinkSchema).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PersonSchema = typeof PersonSchema.infer

export const PersonIncludeSchema = type(
  "'other_names' | 'other_identifiers' | 'links' | 'sources' | 'offices'",
).describe('An enumeration.')

export type PersonIncludeSchema = typeof PersonIncludeSchema.infer

export const PersonListSchema = type({
  pagination: PaginationMetaSchema,
  results: type(PersonSchema).array(),
})

export type PersonListSchema = typeof PersonListSchema.infer
