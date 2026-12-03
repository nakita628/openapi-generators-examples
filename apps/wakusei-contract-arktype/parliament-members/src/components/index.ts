import { type, scope } from 'arktype'

export const GovernmentDepartmentSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imageUrl?': 'string | null',
  'name?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type GovernmentDepartmentSchema = typeof GovernmentDepartmentSchema.infer

export const AnsweringBodySchema = type({
  'department?': GovernmentDepartmentSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'shortName?': 'string | null',
  'target?': 'string | null',
  '+': 'reject',
})

export type AnsweringBodySchema = typeof AnsweringBodySchema.infer

export const BiographyExperienceSchema = type({
  'endMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'endYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'organisation?': 'string | null',
  'startMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'startYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
  'typeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BiographyExperienceSchema = typeof BiographyExperienceSchema.infer

export const LinkSchema = type({
  'href?': 'string | null',
  'method?': 'string | null',
  'rel?': 'string | null',
  '+': 'reject',
})

export type LinkSchema = typeof LinkSchema.infer

export const BiographyExperienceListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(BiographyExperienceSchema).array()).or('null'),
  '+': 'reject',
})

export type BiographyExperienceListItemSchema = typeof BiographyExperienceListItemSchema.infer

export const HouseSchema = type('1 | 2')

export type HouseSchema = typeof HouseSchema.infer

export const BiographyItemSchema = type({
  'additionalInfo?': 'string | null',
  'additionalInfoLink?': 'string | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type BiographyItemSchema = typeof BiographyItemSchema.infer

export const MemberStatusSchema = type('0 | 1 | 2 | 3')

export type MemberStatusSchema = typeof MemberStatusSchema.infer

export const HouseMembershipStatusSchema = type({
  'status?': MemberStatusSchema,
  'statusDescription?': 'string | null',
  'statusId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'statusIsActive?': 'boolean',
  'statusNotes?': 'string | null',
  'statusStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type HouseMembershipStatusSchema = typeof HouseMembershipStatusSchema.infer

export const HouseMembershipSchema = type({
  'house?': HouseSchema,
  'membershipEndDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'membershipEndReason?': 'string | null',
  'membershipEndReasonId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'membershipEndReasonNotes?': 'string | null',
  'membershipFrom?': 'string | null',
  'membershipFromId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'membershipStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'membershipStatus?': HouseMembershipStatusSchema,
  '+': 'reject',
})

export type HouseMembershipSchema = typeof HouseMembershipSchema.infer

export const GovernmentTypeSchema = type('0 | 1 | 2 | 3')

export type GovernmentTypeSchema = typeof GovernmentTypeSchema.infer

export const PartySchema = type({
  'abbreviation?': 'string | null',
  'backgroundColour?': 'string | null',
  'foregroundColour?': 'string | null',
  'governmentType?': GovernmentTypeSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isIndependentParty?': 'boolean',
  'isLordsMainParty?': 'boolean',
  'isLordsSpiritualParty?': 'boolean',
  'name?': 'string | null',
  '+': 'reject',
})

export type PartySchema = typeof PartySchema.infer

export const MemberSchema = type({
  'gender?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestHouseMembership?': HouseMembershipSchema,
  'latestParty?': PartySchema,
  'nameAddressAs?': 'string | null',
  'nameDisplayAs?': 'string | null',
  'nameFullTitle?': 'string | null',
  'nameListAs?': 'string | null',
  'thumbnailUrl?': 'string | null',
  '+': 'reject',
})

export type MemberSchema = typeof MemberSchema.infer

export const MemberItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MemberSchema,
  '+': 'reject',
})

export type MemberItemSchema = typeof MemberItemSchema.infer

export const ConstituencyRepresentationSchema = type({
  'member?': MemberItemSchema,
  'representation?': HouseMembershipSchema,
  '+': 'reject',
})

export type ConstituencyRepresentationSchema = typeof ConstituencyRepresentationSchema.infer

export const ConstituencySchema = type({
  'currentRepresentation?': ConstituencyRepresentationSchema,
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ConstituencySchema = typeof ConstituencySchema.infer

export const ConstituencyItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': ConstituencySchema,
  '+': 'reject',
})

export type ConstituencyItemSchema = typeof ConstituencyItemSchema.infer

export const ConstituencyMembersServiceSearchResultSchema = type({
  'items?': type(type(ConstituencyItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ConstituencyMembersServiceSearchResultSchema =
  typeof ConstituencyMembersServiceSearchResultSchema.infer

export const ConstituencyRepresentationListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(ConstituencyRepresentationSchema).array()).or('null'),
  '+': 'reject',
})

export type ConstituencyRepresentationListItemSchema =
  typeof ConstituencyRepresentationListItemSchema.infer

export const ContactInformationSchema = type({
  'email?': 'string | null',
  'fax?': 'string | null',
  'isPreferred?': 'boolean',
  'isWebAddress?': 'boolean',
  'line1?': 'string | null',
  'line2?': 'string | null',
  'line3?': 'string | null',
  'line4?': 'string | null',
  'line5?': 'string | null',
  'notes?': 'string | null',
  'phone?': 'string | null',
  'postcode?': 'string | null',
  'type?': 'string | null',
  'typeDescription?': 'string | null',
  'typeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ContactInformationSchema = typeof ContactInformationSchema.infer

export const ContactInformationListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(ContactInformationSchema).array()).or('null'),
  '+': 'reject',
})

export type ContactInformationListItemSchema = typeof ContactInformationListItemSchema.infer

export const DebateContributionSchema = type({
  'answerCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'debateId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'debateTitle?': 'string | null',
  'debateWebsiteId?': 'string | null',
  'firstTimecode?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'house?': 'string | null',
  'interventionCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pointsOfOrderCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'questionCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'section?': 'string | null',
  'sittingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'speechCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'statementsCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'supplementaryQuestionCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalContributions?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DebateContributionSchema = typeof DebateContributionSchema.infer

export const DebateContributionItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': DebateContributionSchema,
  '+': 'reject',
})

export type DebateContributionItemSchema = typeof DebateContributionItemSchema.infer

export const DebateContributionMembersServiceSearchResultSchema = type({
  'items?': type(type(DebateContributionItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DebateContributionMembersServiceSearchResultSchema =
  typeof DebateContributionMembersServiceSearchResultSchema.infer

export const EarlyDayMotionSchema = type({
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isAmendment?': 'boolean',
  'isPrayer?': 'boolean',
  'number?': 'string | null',
  'sponsorsCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
})

export type EarlyDayMotionSchema = typeof EarlyDayMotionSchema.infer

export const EarlyDayMotionItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': EarlyDayMotionSchema,
  '+': 'reject',
})

export type EarlyDayMotionItemSchema = typeof EarlyDayMotionItemSchema.infer

export const EarlyDayMotionMembersServiceSearchResultSchema = type({
  'items?': type(type(EarlyDayMotionItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EarlyDayMotionMembersServiceSearchResultSchema =
  typeof EarlyDayMotionMembersServiceSearchResultSchema.infer

export const ElectionCandidateSchema = type({
  'memberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'name?': 'string | null',
  'party?': PartySchema,
  'rankOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'resultChange?': 'string | null',
  'voteShare?': 'number | null',
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ElectionCandidateSchema = typeof ElectionCandidateSchema.infer

export const ElectionResultSchema = type({
  'candidates?': type(type(ElectionCandidateSchema).array()).or('null'),
  'constituencyName?': 'string | null',
  'electionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'electionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'electionTitle?': 'string | null',
  'electorate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isGeneralElection?': 'boolean',
  'isNotional?': 'boolean',
  'majority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'result?': 'string | null',
  'turnout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'winningParty?': PartySchema,
  '+': 'reject',
})

export type ElectionResultSchema = typeof ElectionResultSchema.infer

export const ElectionResultItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': ElectionResultSchema,
  '+': 'reject',
})

export type ElectionResultItemSchema = typeof ElectionResultItemSchema.infer

export const ElectionResultListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(ElectionResultSchema).array()).or('null'),
  '+': 'reject',
})

export type ElectionResultListItemSchema = typeof ElectionResultListItemSchema.infer

export const GenericReferenceDataSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type GenericReferenceDataSchema = typeof GenericReferenceDataSchema.infer

export const GovernmentOppositionPostHolderSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'isPaid?': 'boolean',
  'layingMinisterName?': 'string | null',
  'member?': MemberItemSchema,
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type GovernmentOppositionPostHolderSchema = typeof GovernmentOppositionPostHolderSchema.infer

export const PostTypeSchema = type('0 | 1 | 2')

export type PostTypeSchema = typeof PostTypeSchema.infer

export const GovernmentOppositionPostSchema = type({
  'createdWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'governmentDepartments?': type(type(GovernmentDepartmentSchema).array()).or('null'),
  'hansardName?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'postHolders?': type(type(GovernmentOppositionPostHolderSchema).array()).or('null'),
  'type?': PostTypeSchema,
  '+': 'reject',
})

export type GovernmentOppositionPostSchema = typeof GovernmentOppositionPostSchema.infer

export const GovernmentOppositionPostItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': GovernmentOppositionPostSchema,
  '+': 'reject',
})

export type GovernmentOppositionPostItemSchema = typeof GovernmentOppositionPostItemSchema.infer

export const GroupedQuestionSchema = type({
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'questionUin?': 'string | null',
  '+': 'reject',
})

export type GroupedQuestionSchema = typeof GroupedQuestionSchema.infer

export const LocationTypeSchema = type('0 | 1 | 2 | 3')

export type LocationTypeSchema = typeof LocationTypeSchema.infer

export const LocationContextSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'type?': LocationTypeSchema,
  'typeName?': 'string | null',
  '+': 'reject',
})

export type LocationContextSchema = typeof LocationContextSchema.infer

export const PartySeatCountSchema = type({
  'female?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'male?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'nonBinary?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'party?': PartySchema,
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PartySeatCountSchema = typeof PartySeatCountSchema.infer

export const LocationSchema = type({
  'childContexts?': type(type(LocationContextSchema).array()).or('null'),
  'context?': LocationContextSchema,
  'parentContext?': LocationContextSchema,
  'stateOfTheParties?': type(type(PartySeatCountSchema).array()).or('null'),
  '+': 'reject',
})

export type LocationSchema = typeof LocationSchema.infer

export const LocationItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': LocationSchema,
  '+': 'reject',
})

export type LocationItemSchema = typeof LocationItemSchema.infer

export const LordsByTypeSchema = type({
  'bishop?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hereditary?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'life?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'party?': PartySchema,
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type LordsByTypeSchema = typeof LordsByTypeSchema.infer

export const LordsByTypeItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': LordsByTypeSchema,
  '+': 'reject',
})

export type LordsByTypeItemSchema = typeof LordsByTypeItemSchema.infer

export const LordsByTypeMembersServiceSearchResultSchema = type({
  'items?': type(type(LordsByTypeItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type LordsByTypeMembersServiceSearchResultSchema =
  typeof LordsByTypeMembersServiceSearchResultSchema.infer

export const MemberBiographySchema = type({
  'committeeMemberships?': type(type(BiographyItemSchema).array()).or('null'),
  'electionsContested?': type(type(BiographyItemSchema).array()).or('null'),
  'governmentPosts?': type(type(BiographyItemSchema).array()).or('null'),
  'houseMemberships?': type(type(BiographyItemSchema).array()).or('null'),
  'oppositionPosts?': type(type(BiographyItemSchema).array()).or('null'),
  'otherPosts?': type(type(BiographyItemSchema).array()).or('null'),
  'partyAffiliations?': type(type(BiographyItemSchema).array()).or('null'),
  'representations?': type(type(BiographyItemSchema).array()).or('null'),
  '+': 'reject',
})

export type MemberBiographySchema = typeof MemberBiographySchema.infer

export const MemberBiographyItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MemberBiographySchema,
  '+': 'reject',
})

export type MemberBiographyItemSchema = typeof MemberBiographyItemSchema.infer

export const MemberFocusSchema = type({
  'category?': 'string | null',
  'focus?': 'string[] | null',
  '+': 'reject',
})

export type MemberFocusSchema = typeof MemberFocusSchema.infer

export const MemberFocusListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(MemberFocusSchema).array()).or('null'),
  '+': 'reject',
})

export type MemberFocusListItemSchema = typeof MemberFocusListItemSchema.infer

export const MemberNameSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'nameAddressAs?': 'string | null',
  'nameDisplayAs?': 'string | null',
  'nameFullTitle?': 'string | null',
  'nameListAs?': 'string | null',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MemberNameSchema = typeof MemberNameSchema.infer

export const MemberPartySchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'party?': PartySchema,
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MemberPartySchema = typeof MemberPartySchema.infer

export const MemberHistorySchema = type({
  'houseMembershipHistory?': type(type(HouseMembershipSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'nameHistory?': type(type(MemberNameSchema).array()).or('null'),
  'partyHistory?': type(type(MemberPartySchema).array()).or('null'),
  'thumbnailUrl?': 'string | null',
  '+': 'reject',
})

export type MemberHistorySchema = typeof MemberHistorySchema.infer

export const MemberHistoryItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MemberHistorySchema,
  '+': 'reject',
})

export type MemberHistoryItemSchema = typeof MemberHistoryItemSchema.infer

export const MemberMembersServiceSearchResultSchema = type({
  'items?': type(type(MemberItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MemberMembersServiceSearchResultSchema =
  typeof MemberMembersServiceSearchResultSchema.infer

export const RegisteredInterestSchema = scope({
  RegisteredInterestSchema: {
    'childInterests?': 'RegisteredInterestSchema[] | null',
    'createdWhen?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'deletedWhen?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'interest?': 'string | null',
    'isCorrection?': 'boolean',
    'lastAmendedWhen?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    '+': 'reject',
  },
}).export().RegisteredInterestSchema

export type RegisteredInterestSchema = typeof RegisteredInterestSchema.infer

export const RegisteredInterestCategorySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'interests?': type(type(RegisteredInterestSchema).array()).or('null'),
  'name?': 'string | null',
  'sortOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type RegisteredInterestCategorySchema = typeof RegisteredInterestCategorySchema.infer

export const MembersInterestsSchema = type({
  'interestCategories?': type(type(RegisteredInterestCategorySchema).array()).or('null'),
  'member?': MemberSchema,
  '+': 'reject',
})

export type MembersInterestsSchema = typeof MembersInterestsSchema.infer

export const MembersInterestsItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MembersInterestsSchema,
  '+': 'reject',
})

export type MembersInterestsItemSchema = typeof MembersInterestsItemSchema.infer

export const MembersInterestsMembersServiceSearchResultSchema = type({
  'items?': type(type(MembersInterestsItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MembersInterestsMembersServiceSearchResultSchema =
  typeof MembersInterestsMembersServiceSearchResultSchema.infer

export const StaffSchema = type({
  'details?': 'string | null',
  'forename?': 'string | null',
  'surname?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type StaffSchema = typeof StaffSchema.infer

export const MembersStaffSchema = type({
  'member?': MemberSchema,
  'staff?': type(type(StaffSchema).array()).or('null'),
  '+': 'reject',
})

export type MembersStaffSchema = typeof MembersStaffSchema.infer

export const MembersStaffItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': MembersStaffSchema,
  '+': 'reject',
})

export type MembersStaffItemSchema = typeof MembersStaffItemSchema.infer

export const MembersStaffMembersServiceSearchResultSchema = type({
  'items?': type(type(MembersStaffItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MembersStaffMembersServiceSearchResultSchema =
  typeof MembersStaffMembersServiceSearchResultSchema.infer

export const PartyItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': PartySchema,
  '+': 'reject',
})

export type PartyItemSchema = typeof PartyItemSchema.infer

export const PartyMembersServiceSearchResultSchema = type({
  'items?': type(type(PartyItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PartyMembersServiceSearchResultSchema =
  typeof PartyMembersServiceSearchResultSchema.infer

export const PartySeatCountItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': PartySeatCountSchema,
  '+': 'reject',
})

export type PartySeatCountItemSchema = typeof PartySeatCountItemSchema.infer

export const PartySeatCountMembersServiceSearchResultSchema = type({
  'items?': type(type(PartySeatCountItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PartySeatCountMembersServiceSearchResultSchema =
  typeof PartySeatCountMembersServiceSearchResultSchema.infer

export const PortraitCropEnumSchema = type('0 | 1 | 2 | 3')

export type PortraitCropEnumSchema = typeof PortraitCropEnumSchema.infer

export const RegisteredInterestCategoryListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(RegisteredInterestCategorySchema).array()).or('null'),
  '+': 'reject',
})

export type RegisteredInterestCategoryListItemSchema =
  typeof RegisteredInterestCategoryListItemSchema.infer

export const StaffListItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': type(type(StaffSchema).array()).or('null'),
  '+': 'reject',
})

export type StaffListItemSchema = typeof StaffListItemSchema.infer

export const StringItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': 'string | null',
  '+': 'reject',
})

export type StringItemSchema = typeof StringItemSchema.infer

export const VoteSchema = type({
  'actedAsTeller?': 'boolean',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'divisionNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inAffirmativeLobby?': 'boolean',
  'numberAgainst?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberInFavour?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  '+': 'reject',
})

export type VoteSchema = typeof VoteSchema.infer

export const VoteItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': VoteSchema,
  '+': 'reject',
})

export type VoteItemSchema = typeof VoteItemSchema.infer

export const VoteMembersServiceSearchResultSchema = type({
  'items?': type(type(VoteItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type VoteMembersServiceSearchResultSchema = typeof VoteMembersServiceSearchResultSchema.infer

export const WrittenQuestionSchema = type({
  'answerIsCorrection?': 'boolean | null',
  'answerIsHolding?': 'boolean | null',
  'answerText?': 'string | null',
  'answeringBody?': AnsweringBodySchema,
  'answeringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'answeringMember?': MemberSchema,
  'answeringMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'askingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'attachmentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'correctingMember?': MemberSchema,
  'correctingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dateAnswered?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'dateForAnswer?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'groupedQuestions?': 'string[] | null',
  'groupedQuestionsDates?': type(type(GroupedQuestionSchema).array()).or('null'),
  'heading?': 'string | null',
  'house?': HouseSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isNamedDay?': 'boolean',
  'isWithdrawn?': 'boolean',
  'memberHasInterest?': 'boolean',
  'questionText?': 'string | null',
  'uin?': 'string | null',
  '+': 'reject',
})

export type WrittenQuestionSchema = typeof WrittenQuestionSchema.infer

export const WrittenQuestionItemSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': WrittenQuestionSchema,
  '+': 'reject',
})

export type WrittenQuestionItemSchema = typeof WrittenQuestionItemSchema.infer

export const WrittenQuestionMembersServiceSearchResultSchema = type({
  'items?': type(type(WrittenQuestionItemSchema).array()).or('null'),
  'links?': type(type(LinkSchema).array()).or('null'),
  'resultContext?': 'string | null',
  'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type WrittenQuestionMembersServiceSearchResultSchema =
  typeof WrittenQuestionMembersServiceSearchResultSchema.infer
