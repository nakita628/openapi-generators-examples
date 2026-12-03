import { Schema } from 'effect'

export const AmendmentDecisionSchema = Schema.Literals([
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type AmendmentDecisionSchema = Schema.Schema.Type<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = Schema.StructWithRest(
  Schema.Struct({
    hangingIndentation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    imageType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    indentation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isImage: Schema.optionalKey(Schema.Boolean),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['hangingIndentation', 'imageType', 'indentation', 'isImage', 'text'].includes(key),
    ),
  ),
)

export type AmendmentLineSchema = Schema.Schema.Type<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = Schema.Literals([
  'EditLongTitle',
  'EditBillBody',
  'AddClauseOrSchedule',
  'DeleteClauseOrSchedule',
])

export type AmendmentTypeSchema = Schema.Schema.Type<typeof AmendmentTypeSchema>

export const HouseSchema = Schema.Literals(['All', 'Commons', 'Lords', 'Unassigned'])

export type HouseSchema = Schema.Schema.Type<typeof HouseSchema>

export const AmendmentMemberSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    isLead: Schema.optionalKey(Schema.Boolean),
    memberFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    memberPage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberPhoto: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    party: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'house',
        'isLead',
        'memberFrom',
        'memberId',
        'memberPage',
        'memberPhoto',
        'name',
        'party',
        'partyColour',
        'sortOrder',
      ].includes(key),
    ),
  ),
)

export type AmendmentMemberSchema = Schema.Schema.Type<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    amendmentId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    amendmentLines: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentLineSchema))),
    amendmentNote: Schema.optionalKey(Schema.NullOr(Schema.String)),
    amendmentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    amendmentType: Schema.optionalKey(AmendmentTypeSchema),
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    clause: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    decision: Schema.optionalKey(AmendmentDecisionSchema),
    explanatoryText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    explanatoryTextPrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lineNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    marshalledListText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pageNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    schedule: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sponsors: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentMemberSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amendmentId',
        'amendmentLines',
        'amendmentNote',
        'amendmentPosition',
        'amendmentType',
        'billId',
        'billStageId',
        'clause',
        'decision',
        'explanatoryText',
        'explanatoryTextPrefix',
        'lineNumber',
        'marshalledListText',
        'pageNumber',
        'schedule',
        'sponsors',
      ].includes(key),
    ),
  ),
)

export type AmendmentDetailSchema = Schema.Schema.Type<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amendmentId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    amendmentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
    amendmentType: Schema.optionalKey(AmendmentTypeSchema),
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    clause: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    decision: Schema.optionalKey(AmendmentDecisionSchema),
    lineNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    marshalledListText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pageNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    schedule: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    sponsors: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentMemberSchema))),
    summaryText: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amendmentId',
        'amendmentPosition',
        'amendmentType',
        'billId',
        'billStageId',
        'clause',
        'decision',
        'lineNumber',
        'marshalledListText',
        'pageNumber',
        'schedule',
        'sponsors',
        'summaryText',
      ].includes(key),
    ),
  ),
)

export type AmendmentSearchItemSchema = Schema.Schema.Type<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(AmendmentSearchItemSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type AmendmentSearchItemSearchResultSchema = Schema.Schema.Type<
  typeof AmendmentSearchItemSearchResultSchema
>

export const BillAgentSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phoneNo: Schema.optionalKey(Schema.NullOr(Schema.String)),
    website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['address', 'email', 'name', 'phoneNo', 'website'].includes(key),
    ),
  ),
)

export type BillAgentSchema = Schema.Schema.Type<typeof BillAgentSchema>

export const BillStageSittingSchema = Schema.StructWithRest(
  Schema.Struct({
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['billId', 'billStageId', 'date', 'id', 'stageId'].includes(key),
    ),
  ),
)

export type BillStageSittingSchema = Schema.Schema.Type<typeof BillStageSittingSchema>

export const StageSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    abbreviation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageSittings: Schema.optionalKey(Schema.NullOr(Schema.Array(BillStageSittingSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abbreviation',
        'description',
        'house',
        'id',
        'sessionId',
        'sortOrder',
        'stageId',
        'stageSittings',
      ].includes(key),
    ),
  ),
)

export type StageSummarySchema = Schema.Schema.Type<typeof StageSummarySchema>

export const PromoterSchema = Schema.StructWithRest(
  Schema.Struct({
    organisationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    organisationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['organisationName', 'organisationUrl'].includes(key)),
  ),
)

export type PromoterSchema = Schema.Schema.Type<typeof PromoterSchema>

export const MemberSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    memberFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    memberPage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberPhoto: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    party: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'house',
        'memberFrom',
        'memberId',
        'memberPage',
        'memberPhoto',
        'name',
        'party',
        'partyColour',
      ].includes(key),
    ),
  ),
)

export type MemberSchema = Schema.Schema.Type<typeof MemberSchema>

export const OrganisationSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'url'].includes(key))),
)

export type OrganisationSchema = Schema.Schema.Type<typeof OrganisationSchema>

export const SponsorSchema = Schema.StructWithRest(
  Schema.Struct({
    member: Schema.optionalKey(MemberSchema),
    organisation: Schema.optionalKey(OrganisationSchema),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['member', 'organisation', 'sortOrder'].includes(key)),
  ),
)

export type SponsorSchema = Schema.Schema.Type<typeof SponsorSchema>

export const BillSchema = Schema.StructWithRest(
  Schema.Struct({
    agent: Schema.optionalKey(BillAgentSchema),
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billWithdrawn: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    currentHouse: Schema.optionalKey(HouseSchema),
    currentStage: Schema.optionalKey(StageSummarySchema),
    includedSessionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    introducedSessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isAct: Schema.optionalKey(Schema.Boolean),
    isDefeated: Schema.optionalKey(Schema.Boolean),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    longTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originatingHouse: Schema.optionalKey(HouseSchema),
    petitionInformation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    petitioningPeriod: Schema.optionalKey(Schema.NullOr(Schema.String)),
    promoters: Schema.optionalKey(Schema.NullOr(Schema.Array(PromoterSchema))),
    shortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sponsors: Schema.optionalKey(Schema.NullOr(Schema.Array(SponsorSchema))),
    summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'agent',
        'billId',
        'billTypeId',
        'billWithdrawn',
        'currentHouse',
        'currentStage',
        'includedSessionIds',
        'introducedSessionId',
        'isAct',
        'isDefeated',
        'lastUpdate',
        'longTitle',
        'originatingHouse',
        'petitionInformation',
        'petitioningPeriod',
        'promoters',
        'shortTitle',
        'sponsors',
        'summary',
      ].includes(key),
    ),
  ),
)

export type BillSchema = Schema.Schema.Type<typeof BillSchema>

export const PublicationDocumentSchema = Schema.StructWithRest(
  Schema.Struct({
    contentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    filename: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['contentLength', 'contentType', 'filename', 'id'].includes(key),
    ),
  ),
)

export type PublicationDocumentSchema = Schema.Schema.Type<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contentType', 'id', 'title', 'url'].includes(key)),
  ),
)

export type PublicationLinkSchema = Schema.Schema.Type<typeof PublicationLinkSchema>

export const PublicationTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'name'].includes(key)),
  ),
)

export type PublicationTypeSchema = Schema.Schema.Type<typeof PublicationTypeSchema>

export const BillPublicationSchema = Schema.StructWithRest(
  Schema.Struct({
    displayDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationDocumentSchema))),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationLinkSchema))),
    publicationType: Schema.optionalKey(PublicationTypeSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['displayDate', 'files', 'house', 'id', 'links', 'publicationType', 'title'].includes(key),
    ),
  ),
)

export type BillPublicationSchema = Schema.Schema.Type<typeof BillPublicationSchema>

export const BillPublicationListSchema = Schema.StructWithRest(
  Schema.Struct({
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publications: Schema.optionalKey(Schema.NullOr(Schema.Array(BillPublicationSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['billId', 'publications'].includes(key)),
  ),
)

export type BillPublicationListSchema = Schema.Schema.Type<typeof BillPublicationListSchema>

export const BillSortOrderSchema = Schema.Literals([
  'TitleAscending',
  'TitleDescending',
  'DateUpdatedAscending',
  'DateUpdatedDescending',
])

export type BillSortOrderSchema = Schema.Schema.Type<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = Schema.Literals(['Commons', 'Lords', 'Joint'])

export type CommitteeHouseSchema = Schema.Schema.Type<typeof CommitteeHouseSchema>

export const CommitteeSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(CommitteeHouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['category', 'house', 'id', 'name', 'url'].includes(key)),
  ),
)

export type CommitteeSchema = Schema.Schema.Type<typeof CommitteeSchema>

export const BillStageDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    abbreviation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    committee: Schema.optionalKey(CommitteeSchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextStageBillStageId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    previousStageBillStageId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    sessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stageSittings: Schema.optionalKey(Schema.NullOr(Schema.Array(BillStageSittingSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abbreviation',
        'committee',
        'description',
        'house',
        'id',
        'lastUpdate',
        'nextStageBillStageId',
        'previousStageBillStageId',
        'sessionId',
        'sortOrder',
        'stageId',
        'stageSittings',
      ].includes(key),
    ),
  ),
)

export type BillStageDetailsSchema = Schema.Schema.Type<typeof BillStageDetailsSchema>

export const PublicationSchema = Schema.StructWithRest(
  Schema.Struct({
    displayDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    files: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationDocumentSchema))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationLinkSchema))),
    publicationType: Schema.optionalKey(PublicationTypeSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['displayDate', 'files', 'id', 'links', 'publicationType', 'title'].includes(key),
    ),
  ),
)

export type PublicationSchema = Schema.Schema.Type<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = Schema.StructWithRest(
  Schema.Struct({
    publications: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationSchema))),
    sittingId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['publications', 'sittingId'].includes(key)),
  ),
)

export type BillStageSittingPublicationListSchema = Schema.Schema.Type<
  typeof BillStageSittingPublicationListSchema
>

export const BillStagePublicationListSchema = Schema.StructWithRest(
  Schema.Struct({
    billStageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publications: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationSchema))),
    sittings: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BillStageSittingPublicationListSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['billStageId', 'publications', 'sittings'].includes(key)),
  ),
)

export type BillStagePublicationListSchema = Schema.Schema.Type<
  typeof BillStagePublicationListSchema
>

export const BillStageSittingSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BillStageSittingSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type BillStageSittingSearchResultSchema = Schema.Schema.Type<
  typeof BillStageSittingSearchResultSchema
>

export const BillSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    billId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    billWithdrawn: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    currentHouse: Schema.optionalKey(HouseSchema),
    currentStage: Schema.optionalKey(StageSummarySchema),
    includedSessionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    introducedSessionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isAct: Schema.optionalKey(Schema.Boolean),
    isDefeated: Schema.optionalKey(Schema.Boolean),
    lastUpdate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    originatingHouse: Schema.optionalKey(HouseSchema),
    shortTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'billId',
        'billTypeId',
        'billWithdrawn',
        'currentHouse',
        'currentStage',
        'includedSessionIds',
        'introducedSessionId',
        'isAct',
        'isDefeated',
        'lastUpdate',
        'originatingHouse',
        'shortTitle',
      ].includes(key),
    ),
  ),
)

export type BillSummarySchema = Schema.Schema.Type<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BillSummarySchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type BillSummarySearchResultSchema = Schema.Schema.Type<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = Schema.Literals(['Public', 'Private', 'Hybrid'])

export type BillTypeCategorySchema = Schema.Schema.Type<typeof BillTypeCategorySchema>

export const BillTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(BillTypeCategorySchema),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['category', 'description', 'id', 'name'].includes(key)),
  ),
)

export type BillTypeSchema = Schema.Schema.Type<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BillTypeSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type BillTypeSearchResultSchema = Schema.Schema.Type<typeof BillTypeSearchResultSchema>

export const DecisionSchema = Schema.Literals([
  'All',
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type DecisionSchema = Schema.Schema.Type<typeof DecisionSchema>

export const NewsArticlesSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'displayDate', 'id', 'title'].includes(key)),
  ),
)

export type NewsArticlesSummarySchema = Schema.Schema.Type<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(NewsArticlesSummarySchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type NewsArticlesSummarySearchResultSchema = Schema.Schema.Type<
  typeof NewsArticlesSummarySearchResultSchema
>

export const OriginatingHouseSchema = Schema.Literals(['All', 'Commons', 'Lords'])

export type OriginatingHouseSchema = Schema.Schema.Type<typeof OriginatingHouseSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
    ),
  ),
)

export type ProblemDetailsSchema = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(PublicationTypeSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type PublicationTypeSearchResultSchema = Schema.Schema.Type<
  typeof PublicationTypeSearchResultSchema
>

export const StageReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['house', 'id', 'name'].includes(key)),
  ),
)

export type StageReferenceSchema = Schema.Schema.Type<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(StageReferenceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type StageReferenceSearchResultSchema = Schema.Schema.Type<
  typeof StageReferenceSearchResultSchema
>

export const StageSummarySearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(StageSummarySchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'itemsPerPage', 'totalResults'].includes(key)),
  ),
)

export type StageSummarySearchResultSchema = Schema.Schema.Type<
  typeof StageSummarySearchResultSchema
>
