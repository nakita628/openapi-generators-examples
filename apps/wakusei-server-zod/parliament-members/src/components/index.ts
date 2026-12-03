import * as z from 'zod'

export const GovernmentDepartmentSchema = z.strictObject({
  id: z.int32().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type GovernmentDepartmentSchema = z.infer<typeof GovernmentDepartmentSchema>

export const AnsweringBodySchema = z.strictObject({
  department: GovernmentDepartmentSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  shortName: z.string().nullable().exactOptional(),
  target: z.string().nullable().exactOptional(),
})

export type AnsweringBodySchema = z.infer<typeof AnsweringBodySchema>

export const BiographyExperienceSchema = z.strictObject({
  endMonth: z.int32().nullable().exactOptional(),
  endYear: z.int32().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  organisation: z.string().nullable().exactOptional(),
  startMonth: z.int32().nullable().exactOptional(),
  startYear: z.int32().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type BiographyExperienceSchema = z.infer<typeof BiographyExperienceSchema>

export const LinkSchema = z.strictObject({
  href: z.string().nullable().exactOptional(),
  method: z.string().nullable().exactOptional(),
  rel: z.string().nullable().exactOptional(),
})

export type LinkSchema = z.infer<typeof LinkSchema>

export const BiographyExperienceListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(BiographyExperienceSchema).nullable().exactOptional(),
})

export type BiographyExperienceListItemSchema = z.infer<typeof BiographyExperienceListItemSchema>

export const HouseSchema = z.union([z.literal(1), z.literal(2)])

export type HouseSchema = z.infer<typeof HouseSchema>

export const BiographyItemSchema = z.strictObject({
  additionalInfo: z.string().nullable().exactOptional(),
  additionalInfoLink: z.string().nullable().exactOptional(),
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type BiographyItemSchema = z.infer<typeof BiographyItemSchema>

export const MemberStatusSchema = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])

export type MemberStatusSchema = z.infer<typeof MemberStatusSchema>

export const HouseMembershipStatusSchema = z.strictObject({
  status: MemberStatusSchema.exactOptional(),
  statusDescription: z.string().nullable().exactOptional(),
  statusId: z.int32().nullable().exactOptional(),
  statusIsActive: z.boolean().exactOptional(),
  statusNotes: z.string().nullable().exactOptional(),
  statusStartDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type HouseMembershipStatusSchema = z.infer<typeof HouseMembershipStatusSchema>

export const HouseMembershipSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  membershipEndDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  membershipEndReason: z.string().nullable().exactOptional(),
  membershipEndReasonId: z.int32().nullable().exactOptional(),
  membershipEndReasonNotes: z.string().nullable().exactOptional(),
  membershipFrom: z.string().nullable().exactOptional(),
  membershipFromId: z.int32().nullable().exactOptional(),
  membershipStartDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  membershipStatus: HouseMembershipStatusSchema.exactOptional(),
})

export type HouseMembershipSchema = z.infer<typeof HouseMembershipSchema>

export const GovernmentTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type GovernmentTypeSchema = z.infer<typeof GovernmentTypeSchema>

export const PartySchema = z.strictObject({
  abbreviation: z.string().nullable().exactOptional(),
  backgroundColour: z.string().nullable().exactOptional(),
  foregroundColour: z.string().nullable().exactOptional(),
  governmentType: GovernmentTypeSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isIndependentParty: z.boolean().meta({ readOnly: true }).exactOptional(),
  isLordsMainParty: z.boolean().exactOptional(),
  isLordsSpiritualParty: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type PartySchema = z.infer<typeof PartySchema>

export const MemberSchema = z.strictObject({
  gender: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  latestHouseMembership: HouseMembershipSchema.exactOptional(),
  latestParty: PartySchema.exactOptional(),
  nameAddressAs: z.string().nullable().exactOptional(),
  nameDisplayAs: z.string().nullable().exactOptional(),
  nameFullTitle: z.string().nullable().exactOptional(),
  nameListAs: z.string().nullable().exactOptional(),
  thumbnailUrl: z.string().nullable().exactOptional(),
})

export type MemberSchema = z.infer<typeof MemberSchema>

export const MemberItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MemberSchema.exactOptional(),
})

export type MemberItemSchema = z.infer<typeof MemberItemSchema>

export const ConstituencyRepresentationSchema = z.strictObject({
  member: MemberItemSchema.exactOptional(),
  representation: HouseMembershipSchema.exactOptional(),
})

export type ConstituencyRepresentationSchema = z.infer<typeof ConstituencyRepresentationSchema>

export const ConstituencySchema = z.strictObject({
  currentRepresentation: ConstituencyRepresentationSchema.exactOptional(),
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ConstituencySchema = z.infer<typeof ConstituencySchema>

export const ConstituencyItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: ConstituencySchema.exactOptional(),
})

export type ConstituencyItemSchema = z.infer<typeof ConstituencyItemSchema>

export const ConstituencyMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(ConstituencyItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type ConstituencyMembersServiceSearchResultSchema = z.infer<
  typeof ConstituencyMembersServiceSearchResultSchema
>

export const ConstituencyRepresentationListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(ConstituencyRepresentationSchema).nullable().exactOptional(),
})

export type ConstituencyRepresentationListItemSchema = z.infer<
  typeof ConstituencyRepresentationListItemSchema
>

export const ContactInformationSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  isPreferred: z.boolean().exactOptional(),
  isWebAddress: z.boolean().exactOptional(),
  line1: z.string().nullable().exactOptional(),
  line2: z.string().nullable().exactOptional(),
  line3: z.string().nullable().exactOptional(),
  line4: z.string().nullable().exactOptional(),
  line5: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postcode: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  typeDescription: z.string().nullable().exactOptional(),
  typeId: z.int32().exactOptional(),
})

export type ContactInformationSchema = z.infer<typeof ContactInformationSchema>

export const ContactInformationListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(ContactInformationSchema).nullable().exactOptional(),
})

export type ContactInformationListItemSchema = z.infer<typeof ContactInformationListItemSchema>

export const DebateContributionSchema = z.strictObject({
  answerCount: z.int32().exactOptional(),
  debateId: z.int32().exactOptional(),
  debateTitle: z.string().nullable().exactOptional(),
  debateWebsiteId: z.string().nullable().exactOptional(),
  firstTimecode: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  house: z.string().nullable().exactOptional(),
  interventionCount: z.int32().exactOptional(),
  pointsOfOrderCount: z.int32().exactOptional(),
  questionCount: z.int32().exactOptional(),
  section: z.string().nullable().exactOptional(),
  sittingDate: z.iso.datetime({ offset: true }).exactOptional(),
  speechCount: z.int32().exactOptional(),
  statementsCount: z.int32().exactOptional(),
  supplementaryQuestionCount: z.int32().exactOptional(),
  totalContributions: z.int32().exactOptional(),
})

export type DebateContributionSchema = z.infer<typeof DebateContributionSchema>

export const DebateContributionItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: DebateContributionSchema.exactOptional(),
})

export type DebateContributionItemSchema = z.infer<typeof DebateContributionItemSchema>

export const DebateContributionMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(DebateContributionItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type DebateContributionMembersServiceSearchResultSchema = z.infer<
  typeof DebateContributionMembersServiceSearchResultSchema
>

export const EarlyDayMotionSchema = z.strictObject({
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.int32().exactOptional(),
  isAmendment: z.boolean().exactOptional(),
  isPrayer: z.boolean().exactOptional(),
  number: z.string().nullable().exactOptional(),
  sponsorsCount: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type EarlyDayMotionSchema = z.infer<typeof EarlyDayMotionSchema>

export const EarlyDayMotionItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: EarlyDayMotionSchema.exactOptional(),
})

export type EarlyDayMotionItemSchema = z.infer<typeof EarlyDayMotionItemSchema>

export const EarlyDayMotionMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(EarlyDayMotionItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type EarlyDayMotionMembersServiceSearchResultSchema = z.infer<
  typeof EarlyDayMotionMembersServiceSearchResultSchema
>

export const ElectionCandidateSchema = z.strictObject({
  memberId: z.int32().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  party: PartySchema.exactOptional(),
  rankOrder: z.int32().nullable().exactOptional(),
  resultChange: z.string().nullable().exactOptional(),
  voteShare: z.number().nullable().exactOptional(),
  votes: z.int32().exactOptional(),
})

export type ElectionCandidateSchema = z.infer<typeof ElectionCandidateSchema>

export const ElectionResultSchema = z.strictObject({
  candidates: z.array(ElectionCandidateSchema).nullable().exactOptional(),
  constituencyName: z.string().nullable().exactOptional(),
  electionDate: z.iso.datetime({ offset: true }).exactOptional(),
  electionId: z.int32().exactOptional(),
  electionTitle: z.string().nullable().exactOptional(),
  electorate: z.int32().exactOptional(),
  isGeneralElection: z.boolean().exactOptional(),
  isNotional: z.boolean().exactOptional(),
  majority: z.int32().exactOptional(),
  result: z.string().nullable().exactOptional(),
  turnout: z.int32().exactOptional(),
  winningParty: PartySchema.exactOptional(),
})

export type ElectionResultSchema = z.infer<typeof ElectionResultSchema>

export const ElectionResultItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: ElectionResultSchema.exactOptional(),
})

export type ElectionResultItemSchema = z.infer<typeof ElectionResultItemSchema>

export const ElectionResultListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(ElectionResultSchema).nullable().exactOptional(),
})

export type ElectionResultListItemSchema = z.infer<typeof ElectionResultListItemSchema>

export const GenericReferenceDataSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type GenericReferenceDataSchema = z.infer<typeof GenericReferenceDataSchema>

export const GovernmentOppositionPostHolderSchema = z.strictObject({
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  isPaid: z.boolean().exactOptional(),
  layingMinisterName: z.string().nullable().exactOptional(),
  member: MemberItemSchema.exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type GovernmentOppositionPostHolderSchema = z.infer<
  typeof GovernmentOppositionPostHolderSchema
>

export const PostTypeSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type PostTypeSchema = z.infer<typeof PostTypeSchema>

export const GovernmentOppositionPostSchema = z.strictObject({
  createdWhen: z.iso.datetime({ offset: true }).exactOptional(),
  governmentDepartments: z.array(GovernmentDepartmentSchema).nullable().exactOptional(),
  hansardName: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  postHolders: z.array(GovernmentOppositionPostHolderSchema).nullable().exactOptional(),
  type: PostTypeSchema.exactOptional(),
})

export type GovernmentOppositionPostSchema = z.infer<typeof GovernmentOppositionPostSchema>

export const GovernmentOppositionPostItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: GovernmentOppositionPostSchema.exactOptional(),
})

export type GovernmentOppositionPostItemSchema = z.infer<typeof GovernmentOppositionPostItemSchema>

export const GroupedQuestionSchema = z.strictObject({
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  questionUin: z.string().nullable().exactOptional(),
})

export type GroupedQuestionSchema = z.infer<typeof GroupedQuestionSchema>

export const LocationTypeSchema = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])

export type LocationTypeSchema = z.infer<typeof LocationTypeSchema>

export const LocationContextSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  type: LocationTypeSchema.exactOptional(),
  typeName: z.string().nullable().exactOptional(),
})

export type LocationContextSchema = z.infer<typeof LocationContextSchema>

export const PartySeatCountSchema = z.strictObject({
  female: z.int32().nullable().exactOptional(),
  male: z.int32().nullable().exactOptional(),
  nonBinary: z.int32().nullable().exactOptional(),
  party: PartySchema.exactOptional(),
  total: z.int32().exactOptional(),
})

export type PartySeatCountSchema = z.infer<typeof PartySeatCountSchema>

export const LocationSchema = z.strictObject({
  childContexts: z.array(LocationContextSchema).nullable().exactOptional(),
  context: LocationContextSchema.exactOptional(),
  parentContext: LocationContextSchema.exactOptional(),
  stateOfTheParties: z.array(PartySeatCountSchema).nullable().exactOptional(),
})

export type LocationSchema = z.infer<typeof LocationSchema>

export const LocationItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: LocationSchema.exactOptional(),
})

export type LocationItemSchema = z.infer<typeof LocationItemSchema>

export const LordsByTypeSchema = z.strictObject({
  bishop: z.int32().exactOptional(),
  hereditary: z.int32().exactOptional(),
  life: z.int32().exactOptional(),
  party: PartySchema.exactOptional(),
  total: z.int32().exactOptional(),
})

export type LordsByTypeSchema = z.infer<typeof LordsByTypeSchema>

export const LordsByTypeItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: LordsByTypeSchema.exactOptional(),
})

export type LordsByTypeItemSchema = z.infer<typeof LordsByTypeItemSchema>

export const LordsByTypeMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(LordsByTypeItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type LordsByTypeMembersServiceSearchResultSchema = z.infer<
  typeof LordsByTypeMembersServiceSearchResultSchema
>

export const MemberBiographySchema = z.strictObject({
  committeeMemberships: z.array(BiographyItemSchema).nullable().exactOptional(),
  electionsContested: z.array(BiographyItemSchema).nullable().exactOptional(),
  governmentPosts: z.array(BiographyItemSchema).nullable().exactOptional(),
  houseMemberships: z.array(BiographyItemSchema).nullable().exactOptional(),
  oppositionPosts: z.array(BiographyItemSchema).nullable().exactOptional(),
  otherPosts: z.array(BiographyItemSchema).nullable().exactOptional(),
  partyAffiliations: z.array(BiographyItemSchema).nullable().exactOptional(),
  representations: z.array(BiographyItemSchema).nullable().exactOptional(),
})

export type MemberBiographySchema = z.infer<typeof MemberBiographySchema>

export const MemberBiographyItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MemberBiographySchema.exactOptional(),
})

export type MemberBiographyItemSchema = z.infer<typeof MemberBiographyItemSchema>

export const MemberFocusSchema = z.strictObject({
  category: z.string().nullable().exactOptional(),
  focus: z.array(z.string()).nullable().exactOptional(),
})

export type MemberFocusSchema = z.infer<typeof MemberFocusSchema>

export const MemberFocusListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(MemberFocusSchema).nullable().exactOptional(),
})

export type MemberFocusListItemSchema = z.infer<typeof MemberFocusListItemSchema>

export const MemberNameSchema = z.strictObject({
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  nameAddressAs: z.string().nullable().exactOptional(),
  nameDisplayAs: z.string().nullable().exactOptional(),
  nameFullTitle: z.string().nullable().exactOptional(),
  nameListAs: z.string().nullable().exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type MemberNameSchema = z.infer<typeof MemberNameSchema>

export const MemberPartySchema = z.strictObject({
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  party: PartySchema.exactOptional(),
  startDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type MemberPartySchema = z.infer<typeof MemberPartySchema>

export const MemberHistorySchema = z.strictObject({
  houseMembershipHistory: z.array(HouseMembershipSchema).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  nameHistory: z.array(MemberNameSchema).nullable().exactOptional(),
  partyHistory: z.array(MemberPartySchema).nullable().exactOptional(),
  thumbnailUrl: z.string().nullable().exactOptional(),
})

export type MemberHistorySchema = z.infer<typeof MemberHistorySchema>

export const MemberHistoryItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MemberHistorySchema.exactOptional(),
})

export type MemberHistoryItemSchema = z.infer<typeof MemberHistoryItemSchema>

export const MemberMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(MemberItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type MemberMembersServiceSearchResultSchema = z.infer<
  typeof MemberMembersServiceSearchResultSchema
>

type RegisteredInterestType = {
  childInterests?: RegisteredInterestType[] | null
  createdWhen?: string | null
  deletedWhen?: string | null
  id?: number
  interest?: string | null
  isCorrection?: boolean
  lastAmendedWhen?: string | null
}

export const RegisteredInterestSchema: z.ZodType<RegisteredInterestType> = z.strictObject({
  childInterests: z
    .array(z.lazy(() => RegisteredInterestSchema))
    .nullable()
    .exactOptional(),
  createdWhen: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  deletedWhen: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  interest: z.string().nullable().exactOptional(),
  isCorrection: z.boolean().exactOptional(),
  lastAmendedWhen: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type RegisteredInterestSchema = z.infer<typeof RegisteredInterestSchema>

export const RegisteredInterestCategorySchema = z.strictObject({
  id: z.int32().exactOptional(),
  interests: z.array(RegisteredInterestSchema).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  sortOrder: z.int32().exactOptional(),
})

export type RegisteredInterestCategorySchema = z.infer<typeof RegisteredInterestCategorySchema>

export const MembersInterestsSchema = z.strictObject({
  interestCategories: z.array(RegisteredInterestCategorySchema).nullable().exactOptional(),
  member: MemberSchema.exactOptional(),
})

export type MembersInterestsSchema = z.infer<typeof MembersInterestsSchema>

export const MembersInterestsItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MembersInterestsSchema.exactOptional(),
})

export type MembersInterestsItemSchema = z.infer<typeof MembersInterestsItemSchema>

export const MembersInterestsMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(MembersInterestsItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type MembersInterestsMembersServiceSearchResultSchema = z.infer<
  typeof MembersInterestsMembersServiceSearchResultSchema
>

export const StaffSchema = z.strictObject({
  details: z.string().nullable().exactOptional(),
  forename: z.string().nullable().exactOptional(),
  surname: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type StaffSchema = z.infer<typeof StaffSchema>

export const MembersStaffSchema = z.strictObject({
  member: MemberSchema.exactOptional(),
  staff: z.array(StaffSchema).nullable().exactOptional(),
})

export type MembersStaffSchema = z.infer<typeof MembersStaffSchema>

export const MembersStaffItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: MembersStaffSchema.exactOptional(),
})

export type MembersStaffItemSchema = z.infer<typeof MembersStaffItemSchema>

export const MembersStaffMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(MembersStaffItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type MembersStaffMembersServiceSearchResultSchema = z.infer<
  typeof MembersStaffMembersServiceSearchResultSchema
>

export const PartyItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: PartySchema.exactOptional(),
})

export type PartyItemSchema = z.infer<typeof PartyItemSchema>

export const PartyMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(PartyItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type PartyMembersServiceSearchResultSchema = z.infer<
  typeof PartyMembersServiceSearchResultSchema
>

export const PartySeatCountItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: PartySeatCountSchema.exactOptional(),
})

export type PartySeatCountItemSchema = z.infer<typeof PartySeatCountItemSchema>

export const PartySeatCountMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(PartySeatCountItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type PartySeatCountMembersServiceSearchResultSchema = z.infer<
  typeof PartySeatCountMembersServiceSearchResultSchema
>

export const PortraitCropEnumSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type PortraitCropEnumSchema = z.infer<typeof PortraitCropEnumSchema>

export const RegisteredInterestCategoryListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(RegisteredInterestCategorySchema).nullable().exactOptional(),
})

export type RegisteredInterestCategoryListItemSchema = z.infer<
  typeof RegisteredInterestCategoryListItemSchema
>

export const StaffListItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.array(StaffSchema).nullable().exactOptional(),
})

export type StaffListItemSchema = z.infer<typeof StaffListItemSchema>

export const StringItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type StringItemSchema = z.infer<typeof StringItemSchema>

export const VoteSchema = z.strictObject({
  actedAsTeller: z.boolean().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  divisionNumber: z.int32().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  inAffirmativeLobby: z.boolean().exactOptional(),
  numberAgainst: z.int32().exactOptional(),
  numberInFavour: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type VoteSchema = z.infer<typeof VoteSchema>

export const VoteItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: VoteSchema.exactOptional(),
})

export type VoteItemSchema = z.infer<typeof VoteItemSchema>

export const VoteMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(VoteItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type VoteMembersServiceSearchResultSchema = z.infer<
  typeof VoteMembersServiceSearchResultSchema
>

export const WrittenQuestionSchema = z.strictObject({
  answerIsCorrection: z.boolean().nullable().exactOptional(),
  answerIsHolding: z.boolean().nullable().exactOptional(),
  answerText: z.string().nullable().exactOptional(),
  answeringBody: AnsweringBodySchema.exactOptional(),
  answeringBodyId: z.int32().exactOptional(),
  answeringMember: MemberSchema.exactOptional(),
  answeringMemberId: z.int32().nullable().exactOptional(),
  askingMemberId: z.int32().exactOptional(),
  attachmentCount: z.int32().exactOptional(),
  correctingMember: MemberSchema.exactOptional(),
  correctingMemberId: z.int32().nullable().exactOptional(),
  dateAnswered: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  dateForAnswer: z.iso.datetime({ offset: true }).exactOptional(),
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  groupedQuestions: z.array(z.string()).nullable().exactOptional(),
  groupedQuestionsDates: z.array(GroupedQuestionSchema).nullable().exactOptional(),
  heading: z.string().nullable().exactOptional(),
  house: HouseSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isNamedDay: z.boolean().exactOptional(),
  isWithdrawn: z.boolean().exactOptional(),
  memberHasInterest: z.boolean().exactOptional(),
  questionText: z.string().nullable().exactOptional(),
  uin: z.string().nullable().exactOptional(),
})

export type WrittenQuestionSchema = z.infer<typeof WrittenQuestionSchema>

export const WrittenQuestionItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: WrittenQuestionSchema.exactOptional(),
})

export type WrittenQuestionItemSchema = z.infer<typeof WrittenQuestionItemSchema>

export const WrittenQuestionMembersServiceSearchResultSchema = z.strictObject({
  items: z.array(WrittenQuestionItemSchema).nullable().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  resultContext: z.string().nullable().exactOptional(),
  skip: z.int32().exactOptional(),
  take: z.int32().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type WrittenQuestionMembersServiceSearchResultSchema = z.infer<
  typeof WrittenQuestionMembersServiceSearchResultSchema
>
