import * as z from 'zod'

export const AmendmentDecisionSchema = z.enum([
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type AmendmentDecisionSchema = z.infer<typeof AmendmentDecisionSchema>

export const AmendmentLineSchema = z.strictObject({
  hangingIndentation: z.string().nullable().exactOptional(),
  imageType: z.string().nullable().exactOptional(),
  indentation: z.int32().exactOptional(),
  isImage: z.boolean().exactOptional(),
  text: z.string().nullable().exactOptional(),
})

export type AmendmentLineSchema = z.infer<typeof AmendmentLineSchema>

export const AmendmentTypeSchema = z.enum([
  'EditLongTitle',
  'EditBillBody',
  'AddClauseOrSchedule',
  'DeleteClauseOrSchedule',
])

export type AmendmentTypeSchema = z.infer<typeof AmendmentTypeSchema>

export const HouseSchema = z.enum(['All', 'Commons', 'Lords', 'Unassigned'])

export type HouseSchema = z.infer<typeof HouseSchema>

export const AmendmentMemberSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  isLead: z.boolean().exactOptional(),
  memberFrom: z.string().nullable().exactOptional(),
  memberId: z.int32().exactOptional(),
  memberPage: z.string().nullable().exactOptional(),
  memberPhoto: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  party: z.string().nullable().exactOptional(),
  partyColour: z.string().nullable().exactOptional(),
  sortOrder: z.int32().exactOptional(),
})

export type AmendmentMemberSchema = z.infer<typeof AmendmentMemberSchema>

export const AmendmentDetailSchema = z.strictObject({
  amendmentId: z.int32().exactOptional(),
  amendmentLines: z.array(AmendmentLineSchema).nullable().exactOptional(),
  amendmentNote: z.string().nullable().exactOptional(),
  amendmentPosition: z.string().nullable().exactOptional(),
  amendmentType: AmendmentTypeSchema.exactOptional(),
  billId: z.int32().exactOptional(),
  billStageId: z.int32().exactOptional(),
  clause: z.int32().nullable().exactOptional(),
  decision: AmendmentDecisionSchema.exactOptional(),
  explanatoryText: z.string().nullable().exactOptional(),
  explanatoryTextPrefix: z.string().nullable().exactOptional(),
  lineNumber: z.int32().nullable().exactOptional(),
  marshalledListText: z.string().nullable().exactOptional(),
  pageNumber: z.int32().nullable().exactOptional(),
  schedule: z.int32().nullable().exactOptional(),
  sponsors: z.array(AmendmentMemberSchema).nullable().exactOptional(),
})

export type AmendmentDetailSchema = z.infer<typeof AmendmentDetailSchema>

export const AmendmentSearchItemSchema = z.strictObject({
  amendmentId: z.int32().exactOptional(),
  amendmentPosition: z.string().nullable().exactOptional(),
  amendmentType: AmendmentTypeSchema.exactOptional(),
  billId: z.int32().exactOptional(),
  billStageId: z.int32().exactOptional(),
  clause: z.int32().nullable().exactOptional(),
  decision: AmendmentDecisionSchema.exactOptional(),
  lineNumber: z.int32().nullable().exactOptional(),
  marshalledListText: z.string().nullable().exactOptional(),
  pageNumber: z.int32().nullable().exactOptional(),
  schedule: z.int32().nullable().exactOptional(),
  sponsors: z.array(AmendmentMemberSchema).nullable().exactOptional(),
  summaryText: z.array(z.string()).nullable().exactOptional(),
})

export type AmendmentSearchItemSchema = z.infer<typeof AmendmentSearchItemSchema>

export const AmendmentSearchItemSearchResultSchema = z.strictObject({
  items: z.array(AmendmentSearchItemSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type AmendmentSearchItemSearchResultSchema = z.infer<
  typeof AmendmentSearchItemSearchResultSchema
>

export const BillAgentSchema = z.strictObject({
  address: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  phoneNo: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type BillAgentSchema = z.infer<typeof BillAgentSchema>

export const BillStageSittingSchema = z.strictObject({
  billId: z.int32().exactOptional(),
  billStageId: z.int32().exactOptional(),
  date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  stageId: z.int32().exactOptional(),
})

export type BillStageSittingSchema = z.infer<typeof BillStageSittingSchema>

export const StageSummarySchema = z.strictObject({
  abbreviation: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  sessionId: z.int32().exactOptional(),
  sortOrder: z.int32().exactOptional(),
  stageId: z.int32().exactOptional(),
  stageSittings: z.array(BillStageSittingSchema).nullable().exactOptional(),
})

export type StageSummarySchema = z.infer<typeof StageSummarySchema>

export const PromoterSchema = z.strictObject({
  organisationName: z.string().nullable().exactOptional(),
  organisationUrl: z.string().nullable().exactOptional(),
})

export type PromoterSchema = z.infer<typeof PromoterSchema>

export const MemberSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  memberFrom: z.string().nullable().exactOptional(),
  memberId: z.int32().exactOptional(),
  memberPage: z.string().nullable().exactOptional(),
  memberPhoto: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  party: z.string().nullable().exactOptional(),
  partyColour: z.string().nullable().exactOptional(),
})

export type MemberSchema = z.infer<typeof MemberSchema>

export const OrganisationSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type OrganisationSchema = z.infer<typeof OrganisationSchema>

export const SponsorSchema = z.strictObject({
  member: MemberSchema.exactOptional(),
  organisation: OrganisationSchema.exactOptional(),
  sortOrder: z.int32().exactOptional(),
})

export type SponsorSchema = z.infer<typeof SponsorSchema>

export const BillSchema = z.strictObject({
  agent: BillAgentSchema.exactOptional(),
  billId: z.int32().exactOptional(),
  billTypeId: z.int32().exactOptional(),
  billWithdrawn: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  currentHouse: HouseSchema.exactOptional(),
  currentStage: StageSummarySchema.exactOptional(),
  includedSessionIds: z.array(z.int32()).nullable().exactOptional(),
  introducedSessionId: z.int32().exactOptional(),
  isAct: z.boolean().exactOptional(),
  isDefeated: z.boolean().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  longTitle: z.string().nullable().exactOptional(),
  originatingHouse: HouseSchema.exactOptional(),
  petitionInformation: z.string().nullable().exactOptional(),
  petitioningPeriod: z.string().nullable().exactOptional(),
  promoters: z.array(PromoterSchema).nullable().exactOptional(),
  shortTitle: z.string().nullable().exactOptional(),
  sponsors: z.array(SponsorSchema).nullable().exactOptional(),
  summary: z.string().nullable().exactOptional(),
})

export type BillSchema = z.infer<typeof BillSchema>

export const PublicationDocumentSchema = z.strictObject({
  contentLength: z.int32().exactOptional(),
  contentType: z.string().nullable().exactOptional(),
  filename: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type PublicationDocumentSchema = z.infer<typeof PublicationDocumentSchema>

export const PublicationLinkSchema = z.strictObject({
  contentType: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type PublicationLinkSchema = z.infer<typeof PublicationLinkSchema>

export const PublicationTypeSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type PublicationTypeSchema = z.infer<typeof PublicationTypeSchema>

export const BillPublicationSchema = z.strictObject({
  displayDate: z.iso.datetime({ offset: true }).exactOptional(),
  files: z.array(PublicationDocumentSchema).nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  links: z.array(PublicationLinkSchema).nullable().exactOptional(),
  publicationType: PublicationTypeSchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type BillPublicationSchema = z.infer<typeof BillPublicationSchema>

export const BillPublicationListSchema = z.strictObject({
  billId: z.int32().exactOptional(),
  publications: z.array(BillPublicationSchema).nullable().exactOptional(),
})

export type BillPublicationListSchema = z.infer<typeof BillPublicationListSchema>

export const BillSortOrderSchema = z.enum([
  'TitleAscending',
  'TitleDescending',
  'DateUpdatedAscending',
  'DateUpdatedDescending',
])

export type BillSortOrderSchema = z.infer<typeof BillSortOrderSchema>

export const CommitteeHouseSchema = z.enum(['Commons', 'Lords', 'Joint'])

export type CommitteeHouseSchema = z.infer<typeof CommitteeHouseSchema>

export const CommitteeSchema = z.strictObject({
  category: z.string().nullable().exactOptional(),
  house: CommitteeHouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type CommitteeSchema = z.infer<typeof CommitteeSchema>

export const BillStageDetailsSchema = z.strictObject({
  abbreviation: z.string().nullable().exactOptional(),
  committee: CommitteeSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  nextStageBillStageId: z.int32().nullable().exactOptional(),
  previousStageBillStageId: z.int32().nullable().exactOptional(),
  sessionId: z.int32().exactOptional(),
  sortOrder: z.int32().exactOptional(),
  stageId: z.int32().exactOptional(),
  stageSittings: z.array(BillStageSittingSchema).nullable().exactOptional(),
})

export type BillStageDetailsSchema = z.infer<typeof BillStageDetailsSchema>

export const PublicationSchema = z.strictObject({
  displayDate: z.iso.datetime({ offset: true }).exactOptional(),
  files: z.array(PublicationDocumentSchema).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  links: z.array(PublicationLinkSchema).nullable().exactOptional(),
  publicationType: PublicationTypeSchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type PublicationSchema = z.infer<typeof PublicationSchema>

export const BillStageSittingPublicationListSchema = z.strictObject({
  publications: z.array(PublicationSchema).nullable().exactOptional(),
  sittingId: z.int32().exactOptional(),
})

export type BillStageSittingPublicationListSchema = z.infer<
  typeof BillStageSittingPublicationListSchema
>

export const BillStagePublicationListSchema = z.strictObject({
  billStageId: z.int32().exactOptional(),
  publications: z.array(PublicationSchema).nullable().exactOptional(),
  sittings: z.array(BillStageSittingPublicationListSchema).nullable().exactOptional(),
})

export type BillStagePublicationListSchema = z.infer<typeof BillStagePublicationListSchema>

export const BillStageSittingSearchResultSchema = z.strictObject({
  items: z.array(BillStageSittingSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type BillStageSittingSearchResultSchema = z.infer<typeof BillStageSittingSearchResultSchema>

export const BillSummarySchema = z.strictObject({
  billId: z.int32().exactOptional(),
  billTypeId: z.int32().exactOptional(),
  billWithdrawn: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  currentHouse: HouseSchema.exactOptional(),
  currentStage: StageSummarySchema.exactOptional(),
  includedSessionIds: z.array(z.int32()).nullable().exactOptional(),
  introducedSessionId: z.int32().exactOptional(),
  isAct: z.boolean().exactOptional(),
  isDefeated: z.boolean().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  originatingHouse: HouseSchema.exactOptional(),
  shortTitle: z.string().nullable().exactOptional(),
})

export type BillSummarySchema = z.infer<typeof BillSummarySchema>

export const BillSummarySearchResultSchema = z.strictObject({
  items: z.array(BillSummarySchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type BillSummarySearchResultSchema = z.infer<typeof BillSummarySearchResultSchema>

export const BillTypeCategorySchema = z.enum(['Public', 'Private', 'Hybrid'])

export type BillTypeCategorySchema = z.infer<typeof BillTypeCategorySchema>

export const BillTypeSchema = z.strictObject({
  category: BillTypeCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type BillTypeSchema = z.infer<typeof BillTypeSchema>

export const BillTypeSearchResultSchema = z.strictObject({
  items: z.array(BillTypeSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type BillTypeSearchResultSchema = z.infer<typeof BillTypeSearchResultSchema>

export const DecisionSchema = z.enum([
  'All',
  'NoDecision',
  'Withdrawn',
  'Disagreed',
  'NotMoved',
  'Agreed',
])

export type DecisionSchema = z.infer<typeof DecisionSchema>

export const NewsArticlesSummarySchema = z.strictObject({
  content: z.string().nullable().exactOptional(),
  displayDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type NewsArticlesSummarySchema = z.infer<typeof NewsArticlesSummarySchema>

export const NewsArticlesSummarySearchResultSchema = z.strictObject({
  items: z.array(NewsArticlesSummarySchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type NewsArticlesSummarySearchResultSchema = z.infer<
  typeof NewsArticlesSummarySearchResultSchema
>

export const OriginatingHouseSchema = z.enum(['All', 'Commons', 'Lords'])

export type OriginatingHouseSchema = z.infer<typeof OriginatingHouseSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )

export type ProblemDetailsSchema = z.infer<typeof ProblemDetailsSchema>

export const PublicationTypeSearchResultSchema = z.strictObject({
  items: z.array(PublicationTypeSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type PublicationTypeSearchResultSchema = z.infer<typeof PublicationTypeSearchResultSchema>

export const StageReferenceSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type StageReferenceSchema = z.infer<typeof StageReferenceSchema>

export const StageReferenceSearchResultSchema = z.strictObject({
  items: z.array(StageReferenceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type StageReferenceSearchResultSchema = z.infer<typeof StageReferenceSearchResultSchema>

export const StageSummarySearchResultSchema = z.strictObject({
  items: z.array(StageSummarySchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type StageSummarySearchResultSchema = z.infer<typeof StageSummarySearchResultSchema>
