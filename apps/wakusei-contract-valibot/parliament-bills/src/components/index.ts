import * as v from 'valibot'

export const AmendmentDecisionSchema = v.picklist([
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type AmendmentDecisionSchema = v.InferOutput<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = v.partial(
  v.strictObject({
    hangingIndentation: v.nullable(v.string()),
    imageType: v.nullable(v.string()),
    indentation: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isImage: v.boolean(),
    text: v.nullable(v.string()),
  }),
)

export type AmendmentLineSchema = v.InferOutput<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = v.picklist([
  'EditLongTitle',
  'EditBillBody',
  'AddClauseOrSchedule',
  'DeleteClauseOrSchedule',
])

export type AmendmentTypeSchema = v.InferOutput<typeof AmendmentTypeSchema>

export const HouseSchema = v.picklist(['All', 'Commons', 'Lords', 'Unassigned'])

export type HouseSchema = v.InferOutput<typeof HouseSchema>

export const AmendmentMemberSchema = v.partial(
  v.strictObject({
    house: HouseSchema,
    isLead: v.boolean(),
    memberFrom: v.nullable(v.string()),
    memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    memberPage: v.nullable(v.string()),
    memberPhoto: v.nullable(v.string()),
    name: v.nullable(v.string()),
    party: v.nullable(v.string()),
    partyColour: v.nullable(v.string()),
    sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AmendmentMemberSchema = v.InferOutput<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = v.partial(
  v.strictObject({
    amendmentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    amendmentLines: v.nullable(v.array(AmendmentLineSchema)),
    amendmentNote: v.nullable(v.string()),
    amendmentPosition: v.nullable(v.string()),
    amendmentType: AmendmentTypeSchema,
    billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    clause: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    decision: AmendmentDecisionSchema,
    explanatoryText: v.nullable(v.string()),
    explanatoryTextPrefix: v.nullable(v.string()),
    lineNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    marshalledListText: v.nullable(v.string()),
    pageNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    schedule: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    sponsors: v.nullable(v.array(AmendmentMemberSchema)),
  }),
)

export type AmendmentDetailSchema = v.InferOutput<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = v.partial(
  v.strictObject({
    amendmentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    amendmentPosition: v.nullable(v.string()),
    amendmentType: AmendmentTypeSchema,
    billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    clause: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    decision: AmendmentDecisionSchema,
    lineNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    marshalledListText: v.nullable(v.string()),
    pageNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    schedule: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    sponsors: v.nullable(v.array(AmendmentMemberSchema)),
    summaryText: v.nullable(v.array(v.string())),
  }),
)

export type AmendmentSearchItemSchema = v.InferOutput<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(AmendmentSearchItemSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AmendmentSearchItemSearchResultSchema = v.InferOutput<
  typeof AmendmentSearchItemSearchResultSchema
>

export const BillAgentSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    email: v.nullable(v.string()),
    name: v.nullable(v.string()),
    phoneNo: v.nullable(v.string()),
    website: v.nullable(v.string()),
  }),
)

export type BillAgentSchema = v.InferOutput<typeof BillAgentSchema>

export const BillStageSittingSchema = v.partial(
  v.strictObject({
    billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BillStageSittingSchema = v.InferOutput<typeof BillStageSittingSchema>

export const StageSummarySchema = v.partial(
  v.strictObject({
    abbreviation: v.nullable(v.string()),
    description: v.nullable(v.string()),
    house: HouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sessionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stageSittings: v.nullable(v.array(BillStageSittingSchema)),
  }),
)

export type StageSummarySchema = v.InferOutput<typeof StageSummarySchema>

export const PromoterSchema = v.partial(
  v.strictObject({
    organisationName: v.nullable(v.string()),
    organisationUrl: v.nullable(v.string()),
  }),
)

export type PromoterSchema = v.InferOutput<typeof PromoterSchema>

export const MemberSchema = v.partial(
  v.strictObject({
    house: HouseSchema,
    memberFrom: v.nullable(v.string()),
    memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    memberPage: v.nullable(v.string()),
    memberPhoto: v.nullable(v.string()),
    name: v.nullable(v.string()),
    party: v.nullable(v.string()),
    partyColour: v.nullable(v.string()),
  }),
)

export type MemberSchema = v.InferOutput<typeof MemberSchema>

export const OrganisationSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), url: v.nullable(v.string()) }),
)

export type OrganisationSchema = v.InferOutput<typeof OrganisationSchema>

export const SponsorSchema = v.partial(
  v.strictObject({
    member: MemberSchema,
    organisation: OrganisationSchema,
    sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SponsorSchema = v.InferOutput<typeof SponsorSchema>

export const BillSchema = v.partial(
  v.strictObject({
    agent: BillAgentSchema,
    billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    billTypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    billWithdrawn: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    currentHouse: HouseSchema,
    currentStage: StageSummarySchema,
    includedSessionIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    introducedSessionId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    isAct: v.boolean(),
    isDefeated: v.boolean(),
    lastUpdate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    longTitle: v.nullable(v.string()),
    originatingHouse: HouseSchema,
    petitionInformation: v.nullable(v.string()),
    petitioningPeriod: v.nullable(v.string()),
    promoters: v.nullable(v.array(PromoterSchema)),
    shortTitle: v.nullable(v.string()),
    sponsors: v.nullable(v.array(SponsorSchema)),
    summary: v.nullable(v.string()),
  }),
)

export type BillSchema = v.InferOutput<typeof BillSchema>

export const PublicationDocumentSchema = v.partial(
  v.strictObject({
    contentLength: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    contentType: v.nullable(v.string()),
    filename: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PublicationDocumentSchema = v.InferOutput<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = v.partial(
  v.strictObject({
    contentType: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type PublicationLinkSchema = v.InferOutput<typeof PublicationLinkSchema>

export const PublicationTypeSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type PublicationTypeSchema = v.InferOutput<typeof PublicationTypeSchema>

export const BillPublicationSchema = v.partial(
  v.strictObject({
    displayDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    files: v.nullable(v.array(PublicationDocumentSchema)),
    house: HouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(PublicationLinkSchema)),
    publicationType: PublicationTypeSchema,
    title: v.nullable(v.string()),
  }),
)

export type BillPublicationSchema = v.InferOutput<typeof BillPublicationSchema>

export const BillPublicationListSchema = v.partial(
  v.strictObject({
    billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    publications: v.nullable(v.array(BillPublicationSchema)),
  }),
)

export type BillPublicationListSchema = v.InferOutput<typeof BillPublicationListSchema>

export const BillSortOrderSchema = v.picklist([
  'TitleAscending',
  'TitleDescending',
  'DateUpdatedAscending',
  'DateUpdatedDescending',
])

export type BillSortOrderSchema = v.InferOutput<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = v.picklist(['Commons', 'Lords', 'Joint'])

export type CommitteeHouseSchema = v.InferOutput<typeof CommitteeHouseSchema>

export const CommitteeSchema = v.partial(
  v.strictObject({
    category: v.nullable(v.string()),
    house: CommitteeHouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type CommitteeSchema = v.InferOutput<typeof CommitteeSchema>

export const BillStageDetailsSchema = v.partial(
  v.strictObject({
    abbreviation: v.nullable(v.string()),
    committee: CommitteeSchema,
    description: v.nullable(v.string()),
    house: HouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastUpdate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextStageBillStageId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    previousStageBillStageId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    sessionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stageSittings: v.nullable(v.array(BillStageSittingSchema)),
  }),
)

export type BillStageDetailsSchema = v.InferOutput<typeof BillStageDetailsSchema>

export const PublicationSchema = v.partial(
  v.strictObject({
    displayDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    files: v.nullable(v.array(PublicationDocumentSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(PublicationLinkSchema)),
    publicationType: PublicationTypeSchema,
    title: v.nullable(v.string()),
  }),
)

export type PublicationSchema = v.InferOutput<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = v.partial(
  v.strictObject({
    publications: v.nullable(v.array(PublicationSchema)),
    sittingId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BillStageSittingPublicationListSchema = v.InferOutput<
  typeof BillStageSittingPublicationListSchema
>

export const BillStagePublicationListSchema = v.partial(
  v.strictObject({
    billStageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    publications: v.nullable(v.array(PublicationSchema)),
    sittings: v.nullable(v.array(BillStageSittingPublicationListSchema)),
  }),
)

export type BillStagePublicationListSchema = v.InferOutput<typeof BillStagePublicationListSchema>

export const BillStageSittingSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(BillStageSittingSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BillStageSittingSearchResultSchema = v.InferOutput<
  typeof BillStageSittingSearchResultSchema
>

export const BillSummarySchema = v.partial(
  v.strictObject({
    billId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    billTypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    billWithdrawn: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    currentHouse: HouseSchema,
    currentStage: StageSummarySchema,
    includedSessionIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    introducedSessionId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    isAct: v.boolean(),
    isDefeated: v.boolean(),
    lastUpdate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    originatingHouse: HouseSchema,
    shortTitle: v.nullable(v.string()),
  }),
)

export type BillSummarySchema = v.InferOutput<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(BillSummarySchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BillSummarySearchResultSchema = v.InferOutput<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = v.picklist(['Public', 'Private', 'Hybrid'])

export type BillTypeCategorySchema = v.InferOutput<typeof BillTypeCategorySchema>

export const BillTypeSchema = v.partial(
  v.strictObject({
    category: BillTypeCategorySchema,
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type BillTypeSchema = v.InferOutput<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(BillTypeSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BillTypeSearchResultSchema = v.InferOutput<typeof BillTypeSearchResultSchema>

export const DecisionSchema = v.picklist([
  'All',
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type DecisionSchema = v.InferOutput<typeof DecisionSchema>

export const NewsArticlesSummarySchema = v.partial(
  v.strictObject({
    content: v.nullable(v.string()),
    displayDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
  }),
)

export type NewsArticlesSummarySchema = v.InferOutput<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(NewsArticlesSummarySchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type NewsArticlesSummarySearchResultSchema = v.InferOutput<
  typeof NewsArticlesSummarySearchResultSchema
>

export const OriginatingHouseSchema = v.picklist(['All', 'Commons', 'Lords'])

export type OriginatingHouseSchema = v.InferOutput<typeof OriginatingHouseSchema>

export const ProblemDetailsSchema = v.pipe(
  v.partial(
    v.looseObject({
      detail: v.nullable(v.string()),
      instance: v.nullable(v.string()),
      status: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      title: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        v.safeParse(v.any(), value).success,
    ),
  ),
)

export type ProblemDetailsSchema = v.InferOutput<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(PublicationTypeSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PublicationTypeSearchResultSchema = v.InferOutput<
  typeof PublicationTypeSearchResultSchema
>

export const StageReferenceSchema = v.partial(
  v.strictObject({
    house: HouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type StageReferenceSchema = v.InferOutput<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(StageReferenceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type StageReferenceSearchResultSchema = v.InferOutput<
  typeof StageReferenceSearchResultSchema
>

export const StageSummarySearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(StageSummarySchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type StageSummarySearchResultSchema = v.InferOutput<typeof StageSummarySearchResultSchema>
