import { Effect, Schema } from 'effect'

export const AltIdentifierSchema = Schema.Struct({
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['NCL000123'] }),
  scheme: Schema.String.annotate({ jsonSchemaExamples: ['legacy_openstates'] }),
})

export type AltIdentifierSchema = Schema.Schema.Type<typeof AltIdentifierSchema>

export const AltNameSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Auggie'] }),
  note: Schema.String.annotate({ jsonSchemaExamples: ['nickname'] }),
})

export type AltNameSchema = Schema.Schema.Type<typeof AltNameSchema>

export const BillAbstractSchema = Schema.Struct({
  abstract: Schema.String.annotate({
    jsonSchemaExamples: ['This bill designates a new state arachnid.'],
  }),
  note: Schema.String.annotate({ jsonSchemaExamples: ['house abstract'] }),
})

export type BillAbstractSchema = Schema.Schema.Type<typeof BillAbstractSchema>

export const OrganizationSchema = Schema.Struct({
  classification: Schema.String.annotate({ jsonSchemaExamples: ['legislature'] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina General Assembly'] }),
})

export type OrganizationSchema = Schema.Schema.Type<typeof OrganizationSchema>

export const BillActionSchema = Schema.Struct({
  classification: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['passed']] }),
  date: Schema.String.annotate({ jsonSchemaExamples: ['2020-03-14'] }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['Passed 1st Reading'] }),
  order: Schema.Number.check(Schema.isInt()),
  organization: OrganizationSchema,
})

export type BillActionSchema = Schema.Schema.Type<typeof BillActionSchema>

export const BillDocumentLinkSchema = Schema.Struct({
  media_type: Schema.String.annotate({ jsonSchemaExamples: ['application/pdf'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/doc.pdf'] }),
})

export type BillDocumentLinkSchema = Schema.Schema.Type<typeof BillDocumentLinkSchema>

export const BillDocumentOrVersionSchema = Schema.Struct({
  date: Schema.String.annotate({ jsonSchemaExamples: ['2020-10-01'] }),
  links: Schema.Array(BillDocumentLinkSchema),
  note: Schema.String.annotate({ jsonSchemaExamples: ['Latest Version'] }),
})

export type BillDocumentOrVersionSchema = Schema.Schema.Type<typeof BillDocumentOrVersionSchema>

export const JurisdictionClassificationSchema = Schema.Literals([
  'state',
  'municipality',
  'country',
]).annotate({ description: 'An enumeration.' })

export type JurisdictionClassificationSchema = Schema.Schema.Type<
  typeof JurisdictionClassificationSchema
>

export const CompactJurisdictionSchema = Schema.Struct({
  classification: JurisdictionClassificationSchema.annotate({ jsonSchemaExamples: ['state'] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-jurisdiction/country:us/state:nc/government'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina'] }),
})

export type CompactJurisdictionSchema = Schema.Schema.Type<typeof CompactJurisdictionSchema>

export const BillIdentifierSchema = Schema.Struct({
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['HB 74'] }),
})

export type BillIdentifierSchema = Schema.Schema.Type<typeof BillIdentifierSchema>

export const BillTitleSchema = Schema.Struct({
  note: Schema.String.annotate({ jsonSchemaExamples: ['short title'] }),
  title: Schema.String.annotate({
    jsonSchemaExamples: ['Designating the scorpion as the state arachnid.'],
  }),
})

export type BillTitleSchema = Schema.Schema.Type<typeof BillTitleSchema>

export const RelatedBillSchema = Schema.Struct({
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['HB 123'] }),
  legislative_session: Schema.String.annotate({ jsonSchemaExamples: ['2022S1'] }),
  relation_type: Schema.String.annotate({ jsonSchemaExamples: ['companion'] }),
})

export type RelatedBillSchema = Schema.Schema.Type<typeof RelatedBillSchema>

export const LinkSchema = Schema.Struct({
  note: Schema.String.annotate({ jsonSchemaExamples: ['homepage'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/'] }),
})

export type LinkSchema = Schema.Schema.Type<typeof LinkSchema>

export const OrgClassificationSchema = Schema.Literals([
  'legislature',
  'executive',
  'lower',
  'upper',
  'government',
]).annotate({ description: 'An enumeration.' })

export type OrgClassificationSchema = Schema.Schema.Type<typeof OrgClassificationSchema>

export const CurrentRoleSchema = Schema.Struct({
  district: Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ jsonSchemaExamples: [3] }),
  division_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['ocd-division/country:us/state:nc/sldu:3'],
  }),
  org_classification: OrgClassificationSchema.annotate({ jsonSchemaExamples: ['upper'] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Senator'] }),
})

export type CurrentRoleSchema = Schema.Schema.Type<typeof CurrentRoleSchema>

export const CompactPersonSchema = Schema.Struct({
  current_role: Schema.optionalKey(CurrentRoleSchema),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Angela Augusta'] }),
  party: Schema.String.annotate({ jsonSchemaExamples: ['Democratic'] }),
})

export type CompactPersonSchema = Schema.Schema.Type<typeof CompactPersonSchema>

export const BillSponsorshipSchema = Schema.Struct({
  classification: Schema.String.annotate({ jsonSchemaExamples: ['primary'] }),
  entity_type: Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['JONES'] }),
  organization: Schema.optionalKey(OrganizationSchema),
  person: Schema.optionalKey(CompactPersonSchema),
  primary: Schema.Boolean,
})

export type BillSponsorshipSchema = Schema.Schema.Type<typeof BillSponsorshipSchema>

export const VoteCountSchema = Schema.Struct({
  option: Schema.String.annotate({ jsonSchemaExamples: ['yes'] }),
  value: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [48] }),
})

export type VoteCountSchema = Schema.Schema.Type<typeof VoteCountSchema>

export const PersonVoteSchema = Schema.Struct({
  option: Schema.String.annotate({ jsonSchemaExamples: ['no'] }),
  voter: Schema.optionalKey(CompactPersonSchema),
  voter_name: Schema.String.annotate({ jsonSchemaExamples: ['Wu'] }),
})

export type PersonVoteSchema = Schema.Schema.Type<typeof PersonVoteSchema>

export const VoteEventSchema = Schema.Struct({
  counts: Schema.Array(VoteCountSchema),
  extras: Schema.Struct({}),
  id: Schema.String,
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['HV #3312'] }),
  motion_classification: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ jsonSchemaExamples: [['passage']] }),
  motion_text: Schema.String.annotate({ jsonSchemaExamples: ['Shall the bill be passed?'] }),
  organization: OrganizationSchema,
  result: Schema.String.annotate({ jsonSchemaExamples: ['pass'] }),
  sources: Schema.Array(LinkSchema),
  start_date: Schema.String.annotate({ jsonSchemaExamples: ['2020-09-18'] }),
  votes: Schema.Array(PersonVoteSchema),
})

export type VoteEventSchema = Schema.Schema.Type<typeof VoteEventSchema>

export const BillSchema = Schema.Struct({
  abstracts: Schema.optionalKey(Schema.Array(BillAbstractSchema)),
  actions: Schema.optionalKey(Schema.Array(BillActionSchema)),
  classification: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ jsonSchemaExamples: [['resolution']] }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  documents: Schema.optionalKey(Schema.Array(BillDocumentOrVersionSchema)),
  extras: Schema.Struct({})
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ jsonSchemaExamples: [{}] }),
  first_action_date: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['2020-01-01'],
  }),
  from_organization: OrganizationSchema,
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-bill/f0049138-1ad8-4506-a2a4-f4dd1251bbba'],
  }),
  identifier: Schema.String.annotate({ jsonSchemaExamples: ['SB 113'] }),
  jurisdiction: CompactJurisdictionSchema,
  latest_action_date: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['2020-02-01'],
  }),
  latest_action_description: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ).annotate({ jsonSchemaExamples: ['Introduced in House'] }),
  latest_passage_date: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['2020-03-01'],
  }),
  openstates_url: Schema.String.annotate({
    jsonSchemaExamples: ['https://openstates.org/nc/bills/2019/HB1105/'],
  }),
  other_identifiers: Schema.optionalKey(Schema.Array(BillIdentifierSchema)),
  other_titles: Schema.optionalKey(Schema.Array(BillTitleSchema)),
  related_bills: Schema.optionalKey(Schema.Array(RelatedBillSchema)),
  session: Schema.String.annotate({ jsonSchemaExamples: ['2020'] }),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
  sponsorships: Schema.optionalKey(Schema.Array(BillSponsorshipSchema)),
  subject: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ jsonSchemaExamples: [['SCORPIONS', 'SYMBOLS']] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Adopting a State Scorpion'] }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  versions: Schema.optionalKey(Schema.Array(BillDocumentOrVersionSchema)),
  votes: Schema.optionalKey(Schema.Array(VoteEventSchema)),
})

export type BillSchema = Schema.Schema.Type<typeof BillSchema>

export const BillIncludeSchema = Schema.Literals([
  'sponsorships',
  'abstracts',
  'other_titles',
  'other_identifiers',
  'actions',
  'sources',
  'documents',
  'versions',
  'votes',
  'related_bills',
]).annotate({ description: 'An enumeration.' })

export type BillIncludeSchema = Schema.Schema.Type<typeof BillIncludeSchema>

export const PaginationMetaSchema = Schema.Struct({
  max_page: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  page: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  per_page: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
  total_items: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [52] }),
})

export type PaginationMetaSchema = Schema.Schema.Type<typeof PaginationMetaSchema>

export const BillListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(BillSchema),
})

export type BillListSchema = Schema.Schema.Type<typeof BillListSchema>

export const BillSortOptionSchema = Schema.Literals([
  'updated_asc',
  'updated_desc',
  'first_action_asc',
  'first_action_desc',
  'latest_action_asc',
  'latest_action_desc',
]).annotate({ description: 'An enumeration.' })

export type BillSortOptionSchema = Schema.Schema.Type<typeof BillSortOptionSchema>

export const PostSchema = Schema.Struct({
  division_id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-division/country:us/state:mn/sldu:4'],
  }),
  label: Schema.String.annotate({ jsonSchemaExamples: ['2'] }),
  maximum_memberships: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  role: Schema.String.annotate({ jsonSchemaExamples: ['Senator'] }),
})

export type PostSchema = Schema.Schema.Type<typeof PostSchema>

export const ChamberSchema = Schema.Struct({
  classification: Schema.String.annotate({ jsonSchemaExamples: ['legislature'] }),
  districts: Schema.optionalKey(Schema.Array(PostSchema)),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/32aab083-d7a0-44e0-9b95-a7790c542605'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina General Assembly'] }),
})

export type ChamberSchema = Schema.Schema.Type<typeof ChamberSchema>

export const CommitteeClassificationSchema = Schema.Literals([
  'committee',
  'subcommittee',
]).annotate({ description: 'An enumeration.' })

export type CommitteeClassificationSchema = Schema.Schema.Type<typeof CommitteeClassificationSchema>

export const CommitteeMembershipSchema = Schema.Struct({
  person: Schema.optionalKey(CompactPersonSchema),
  person_name: Schema.String,
  role: Schema.String,
})

export type CommitteeMembershipSchema = Schema.Schema.Type<typeof CommitteeMembershipSchema>

export const CommitteeSchema = Schema.Struct({
  classification: CommitteeClassificationSchema,
  extras: Schema.Struct({}).annotate({ jsonSchemaExamples: [{ room: 'Room 4B' }] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-0123456789ab'],
  }),
  links: Schema.optionalKey(Schema.Array(LinkSchema)),
  memberships: Schema.optionalKey(Schema.Array(CommitteeMembershipSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Health & Public Services'] }),
  other_names: Schema.optionalKey(Schema.Array(AltNameSchema)),
  parent_id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-organization/aabbbbcc-dddd-eeee-ffff-999988887777'],
  }),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
})

export type CommitteeSchema = Schema.Schema.Type<typeof CommitteeSchema>

export const CommitteeIncludeSchema = Schema.Literals(['memberships', 'links', 'sources']).annotate(
  { description: 'An enumeration.' },
)

export type CommitteeIncludeSchema = Schema.Schema.Type<typeof CommitteeIncludeSchema>

export const CommitteeListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(CommitteeSchema),
})

export type CommitteeListSchema = Schema.Schema.Type<typeof CommitteeListSchema>

export const CompactBillSchema = Schema.Struct({
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-bill/12345678-0000-1111-2222-333344445555'],
  }),
  identifier: Schema.String,
  session: Schema.String,
  title: Schema.String,
})

export type CompactBillSchema = Schema.Schema.Type<typeof CompactBillSchema>

export const CompactVoteEventSchema = Schema.Struct({
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-vote/12345678-0000-1111-2222-333344445555'],
  }),
  motion_text: Schema.String.annotate({ jsonSchemaExamples: ['Shall the bill be passed?'] }),
})

export type CompactVoteEventSchema = Schema.Schema.Type<typeof CompactVoteEventSchema>

export const DataExportSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  data_type: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  url: Schema.String,
})

export type DataExportSchema = Schema.Schema.Type<typeof DataExportSchema>

export const EventMediaSchema = Schema.Struct({
  classification: Schema.String,
  date: Schema.String,
  links: Schema.Array(LinkSchema),
  note: Schema.String,
  offset: Schema.Number.check(Schema.isInt()),
})

export type EventMediaSchema = Schema.Schema.Type<typeof EventMediaSchema>

export const EventRelatedEntitySchema = Schema.Struct({
  bill: Schema.optionalKey(CompactBillSchema),
  entity_type: Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['JONES'] }),
  note: Schema.String,
  organization: Schema.optionalKey(OrganizationSchema),
  person: Schema.optionalKey(CompactPersonSchema),
  vote: Schema.optionalKey(CompactVoteEventSchema),
})

export type EventRelatedEntitySchema = Schema.Schema.Type<typeof EventRelatedEntitySchema>

export const EventAgendaItemSchema = Schema.Struct({
  classification: Schema.Array(Schema.String),
  description: Schema.String,
  extras: Schema.Struct({}),
  media: Schema.Array(EventMediaSchema),
  notes: Schema.Array(Schema.String),
  order: Schema.Number.check(Schema.isInt()),
  related_entities: Schema.Array(EventRelatedEntitySchema),
  subjects: Schema.Array(Schema.String),
})

export type EventAgendaItemSchema = Schema.Schema.Type<typeof EventAgendaItemSchema>

export const EventDocumentSchema = Schema.Struct({
  classification: Schema.String,
  date: Schema.String,
  links: Schema.Array(LinkSchema),
  note: Schema.String,
})

export type EventDocumentSchema = Schema.Schema.Type<typeof EventDocumentSchema>

export const EventLocationSchema = Schema.Struct({ name: Schema.String, url: Schema.String })

export type EventLocationSchema = Schema.Schema.Type<typeof EventLocationSchema>

export const EventParticipantSchema = Schema.Struct({
  entity_type: Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['JONES'] }),
  note: Schema.String,
  organization: Schema.optionalKey(OrganizationSchema),
  person: Schema.optionalKey(CompactPersonSchema),
})

export type EventParticipantSchema = Schema.Schema.Type<typeof EventParticipantSchema>

export const EventSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.Array(EventAgendaItemSchema)),
  all_day: Schema.Boolean,
  classification: Schema.String,
  deleted: Schema.Boolean,
  description: Schema.String,
  documents: Schema.optionalKey(Schema.Array(EventDocumentSchema)),
  end_date: Schema.String,
  id: Schema.String,
  jurisdiction: CompactJurisdictionSchema,
  links: Schema.optionalKey(Schema.Array(LinkSchema)),
  location: Schema.optionalKey(EventLocationSchema),
  media: Schema.optionalKey(Schema.Array(EventMediaSchema)),
  name: Schema.String,
  participants: Schema.optionalKey(Schema.Array(EventParticipantSchema)),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
  start_date: Schema.String,
  status: Schema.String,
  upstream_id: Schema.String,
})

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const EventIncludeSchema = Schema.Literals([
  'links',
  'sources',
  'media',
  'documents',
  'participants',
  'agenda',
]).annotate({ description: 'An enumeration.' })

export type EventIncludeSchema = Schema.Schema.Type<typeof EventIncludeSchema>

export const EventListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(EventSchema),
})

export type EventListSchema = Schema.Schema.Type<typeof EventListSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationErrorSchema = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationErrorSchema = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const RunPlanSchema = Schema.Struct({
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  success: Schema.Boolean,
})

export type RunPlanSchema = Schema.Schema.Type<typeof RunPlanSchema>

export const LegislativeSessionSchema = Schema.Struct({
  classification: Schema.String,
  downloads: Schema.optionalKey(Schema.Array(DataExportSchema)),
  end_date: Schema.String,
  identifier: Schema.String,
  name: Schema.String,
  start_date: Schema.String,
})

export type LegislativeSessionSchema = Schema.Schema.Type<typeof LegislativeSessionSchema>

export const JurisdictionSchema = Schema.Struct({
  classification: JurisdictionClassificationSchema.annotate({ jsonSchemaExamples: ['state'] }),
  division_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['ocd-division/country:us/state:nc'],
  }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-jurisdiction/country:us/state:nc/government'],
  }),
  latest_bill_update: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latest_people_update: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latest_runs: Schema.optionalKey(Schema.Array(RunPlanSchema)),
  legislative_sessions: Schema.optionalKey(Schema.Array(LegislativeSessionSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['North Carolina'] }),
  organizations: Schema.optionalKey(Schema.Array(ChamberSchema)),
  url: Schema.String.annotate({ jsonSchemaExamples: ['https://nc.gov'] }),
})

export type JurisdictionSchema = Schema.Schema.Type<typeof JurisdictionSchema>

export const JurisdictionIncludeSchema = Schema.Literals([
  'organizations',
  'legislative_sessions',
  'latest_runs',
]).annotate({ description: 'An enumeration.' })

export type JurisdictionIncludeSchema = Schema.Schema.Type<typeof JurisdictionIncludeSchema>

export const JurisdictionListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(JurisdictionSchema),
})

export type JurisdictionListSchema = Schema.Schema.Type<typeof JurisdictionListSchema>

export const OfficeSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['212 Maple Lane; Raleigh NC; 27526'] }),
  ),
  classification: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['capitol'] })),
  fax: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['919-555-1234'] })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['District Office'] }),
  voice: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['919-555-0064'] })),
})

export type OfficeSchema = Schema.Schema.Type<typeof OfficeSchema>

export const PersonSchema = Schema.Struct({
  birth_date: Schema.String.annotate({ jsonSchemaExamples: ['1960-05-04'] }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  current_role: Schema.optionalKey(CurrentRoleSchema),
  death_date: Schema.String.annotate({ jsonSchemaExamples: ['2019-04-10'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['aperson@example.com'] }),
  extras: Schema.Struct({}).annotate({ jsonSchemaExamples: [{ profession: 'Doctor' }] }),
  family_name: Schema.String.annotate({ jsonSchemaExamples: ['Augusta'] }),
  gender: Schema.String.annotate({ jsonSchemaExamples: ['female'] }),
  given_name: Schema.String.annotate({ jsonSchemaExamples: ['Angela'] }),
  id: Schema.String.annotate({
    jsonSchemaExamples: ['ocd-person/adb58f21-f2fd-4830-85b6-f490b0867d14'],
  }),
  image: Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/ncimg/3.png'] }),
  jurisdiction: CompactJurisdictionSchema,
  links: Schema.optionalKey(Schema.Array(LinkSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Angela Augusta'] }),
  offices: Schema.optionalKey(Schema.Array(OfficeSchema)),
  openstates_url: Schema.String.annotate({
    jsonSchemaExamples: ['https://openstates.org/person/amos-l-quick-iii-28NRPPfJA6FGVl9RrjpKjl/'],
  }),
  other_identifiers: Schema.optionalKey(Schema.Array(AltIdentifierSchema)),
  other_names: Schema.optionalKey(Schema.Array(AltNameSchema)),
  party: Schema.String.annotate({ jsonSchemaExamples: ['Democratic'] }),
  sources: Schema.optionalKey(Schema.Array(LinkSchema)),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type PersonSchema = Schema.Schema.Type<typeof PersonSchema>

export const PersonIncludeSchema = Schema.Literals([
  'other_names',
  'other_identifiers',
  'links',
  'sources',
  'offices',
]).annotate({ description: 'An enumeration.' })

export type PersonIncludeSchema = Schema.Schema.Type<typeof PersonIncludeSchema>

export const PersonListSchema = Schema.Struct({
  pagination: PaginationMetaSchema,
  results: Schema.Array(PersonSchema),
})

export type PersonListSchema = Schema.Schema.Type<typeof PersonListSchema>
