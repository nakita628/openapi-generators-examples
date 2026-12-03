import * as v from 'valibot'

export const GovernmentDepartmentSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    imageUrl: v.nullable(v.string()),
    name: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type GovernmentDepartmentSchema = v.InferOutput<typeof GovernmentDepartmentSchema>

export const AnsweringBodySchema = v.partial(
  v.strictObject({
    department: GovernmentDepartmentSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    shortName: v.nullable(v.string()),
    target: v.nullable(v.string()),
  }),
)

export type AnsweringBodySchema = v.InferOutput<typeof AnsweringBodySchema>

export const BiographyExperienceSchema = v.partial(
  v.strictObject({
    endMonth: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    endYear: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    organisation: v.nullable(v.string()),
    startMonth: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    startYear: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    title: v.nullable(v.string()),
    type: v.nullable(v.string()),
    typeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BiographyExperienceSchema = v.InferOutput<typeof BiographyExperienceSchema>

export const LinkSchema = v.partial(
  v.strictObject({
    href: v.nullable(v.string()),
    method: v.nullable(v.string()),
    rel: v.nullable(v.string()),
  }),
)

export type LinkSchema = v.InferOutput<typeof LinkSchema>

export const BiographyExperienceListItemSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: v.nullable(v.array(BiographyExperienceSchema)),
  }),
)

export type BiographyExperienceListItemSchema = v.InferOutput<
  typeof BiographyExperienceListItemSchema
>

export const HouseSchema = v.union([v.literal(1), v.literal(2)])

export type HouseSchema = v.InferOutput<typeof HouseSchema>

export const BiographyItemSchema = v.partial(
  v.strictObject({
    additionalInfo: v.nullable(v.string()),
    additionalInfoLink: v.nullable(v.string()),
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    house: HouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BiographyItemSchema = v.InferOutput<typeof BiographyItemSchema>

export const MemberStatusSchema = v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)])

export type MemberStatusSchema = v.InferOutput<typeof MemberStatusSchema>

export const HouseMembershipStatusSchema = v.partial(
  v.strictObject({
    status: MemberStatusSchema,
    statusDescription: v.nullable(v.string()),
    statusId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    statusIsActive: v.boolean(),
    statusNotes: v.nullable(v.string()),
    statusStartDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type HouseMembershipStatusSchema = v.InferOutput<typeof HouseMembershipStatusSchema>

export const HouseMembershipSchema = v.partial(
  v.strictObject({
    house: HouseSchema,
    membershipEndDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    membershipEndReason: v.nullable(v.string()),
    membershipEndReasonId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    membershipEndReasonNotes: v.nullable(v.string()),
    membershipFrom: v.nullable(v.string()),
    membershipFromId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    membershipStartDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    membershipStatus: HouseMembershipStatusSchema,
  }),
)

export type HouseMembershipSchema = v.InferOutput<typeof HouseMembershipSchema>

export const GovernmentTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type GovernmentTypeSchema = v.InferOutput<typeof GovernmentTypeSchema>

export const PartySchema = v.partial(
  v.strictObject({
    abbreviation: v.nullable(v.string()),
    backgroundColour: v.nullable(v.string()),
    foregroundColour: v.nullable(v.string()),
    governmentType: GovernmentTypeSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isIndependentParty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isLordsMainParty: v.boolean(),
    isLordsSpiritualParty: v.boolean(),
    name: v.nullable(v.string()),
  }),
)

export type PartySchema = v.InferOutput<typeof PartySchema>

export const MemberSchema = v.partial(
  v.strictObject({
    gender: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestHouseMembership: HouseMembershipSchema,
    latestParty: PartySchema,
    nameAddressAs: v.nullable(v.string()),
    nameDisplayAs: v.nullable(v.string()),
    nameFullTitle: v.nullable(v.string()),
    nameListAs: v.nullable(v.string()),
    thumbnailUrl: v.nullable(v.string()),
  }),
)

export type MemberSchema = v.InferOutput<typeof MemberSchema>

export const MemberItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MemberSchema }),
)

export type MemberItemSchema = v.InferOutput<typeof MemberItemSchema>

export const ConstituencyRepresentationSchema = v.partial(
  v.strictObject({ member: MemberItemSchema, representation: HouseMembershipSchema }),
)

export type ConstituencyRepresentationSchema = v.InferOutput<
  typeof ConstituencyRepresentationSchema
>

export const ConstituencySchema = v.partial(
  v.strictObject({
    currentRepresentation: ConstituencyRepresentationSchema,
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ConstituencySchema = v.InferOutput<typeof ConstituencySchema>

export const ConstituencyItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ConstituencySchema }),
)

export type ConstituencyItemSchema = v.InferOutput<typeof ConstituencyItemSchema>

export const ConstituencyMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ConstituencyItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ConstituencyMembersServiceSearchResultSchema = v.InferOutput<
  typeof ConstituencyMembersServiceSearchResultSchema
>

export const ConstituencyRepresentationListItemSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: v.nullable(v.array(ConstituencyRepresentationSchema)),
  }),
)

export type ConstituencyRepresentationListItemSchema = v.InferOutput<
  typeof ConstituencyRepresentationListItemSchema
>

export const ContactInformationSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    fax: v.nullable(v.string()),
    isPreferred: v.boolean(),
    isWebAddress: v.boolean(),
    line1: v.nullable(v.string()),
    line2: v.nullable(v.string()),
    line3: v.nullable(v.string()),
    line4: v.nullable(v.string()),
    line5: v.nullable(v.string()),
    notes: v.nullable(v.string()),
    phone: v.nullable(v.string()),
    postcode: v.nullable(v.string()),
    type: v.nullable(v.string()),
    typeDescription: v.nullable(v.string()),
    typeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ContactInformationSchema = v.InferOutput<typeof ContactInformationSchema>

export const ContactInformationListItemSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: v.nullable(v.array(ContactInformationSchema)),
  }),
)

export type ContactInformationListItemSchema = v.InferOutput<
  typeof ContactInformationListItemSchema
>

export const DebateContributionSchema = v.partial(
  v.strictObject({
    answerCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    debateId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    debateTitle: v.nullable(v.string()),
    debateWebsiteId: v.nullable(v.string()),
    firstTimecode: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    house: v.nullable(v.string()),
    interventionCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pointsOfOrderCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    questionCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    section: v.nullable(v.string()),
    sittingDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    speechCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    statementsCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    supplementaryQuestionCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalContributions: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type DebateContributionSchema = v.InferOutput<typeof DebateContributionSchema>

export const DebateContributionItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: DebateContributionSchema }),
)

export type DebateContributionItemSchema = v.InferOutput<typeof DebateContributionItemSchema>

export const DebateContributionMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(DebateContributionItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DebateContributionMembersServiceSearchResultSchema = v.InferOutput<
  typeof DebateContributionMembersServiceSearchResultSchema
>

export const EarlyDayMotionSchema = v.partial(
  v.strictObject({
    dateTabled: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isAmendment: v.boolean(),
    isPrayer: v.boolean(),
    number: v.nullable(v.string()),
    sponsorsCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
  }),
)

export type EarlyDayMotionSchema = v.InferOutput<typeof EarlyDayMotionSchema>

export const EarlyDayMotionItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: EarlyDayMotionSchema }),
)

export type EarlyDayMotionItemSchema = v.InferOutput<typeof EarlyDayMotionItemSchema>

export const EarlyDayMotionMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(EarlyDayMotionItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EarlyDayMotionMembersServiceSearchResultSchema = v.InferOutput<
  typeof EarlyDayMotionMembersServiceSearchResultSchema
>

export const ElectionCandidateSchema = v.partial(
  v.strictObject({
    memberId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    name: v.nullable(v.string()),
    party: PartySchema,
    rankOrder: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    resultChange: v.nullable(v.string()),
    voteShare: v.nullable(v.number()),
    votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ElectionCandidateSchema = v.InferOutput<typeof ElectionCandidateSchema>

export const ElectionResultSchema = v.partial(
  v.strictObject({
    candidates: v.nullable(v.array(ElectionCandidateSchema)),
    constituencyName: v.nullable(v.string()),
    electionDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    electionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    electionTitle: v.nullable(v.string()),
    electorate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isGeneralElection: v.boolean(),
    isNotional: v.boolean(),
    majority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    result: v.nullable(v.string()),
    turnout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    winningParty: PartySchema,
  }),
)

export type ElectionResultSchema = v.InferOutput<typeof ElectionResultSchema>

export const ElectionResultItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ElectionResultSchema }),
)

export type ElectionResultItemSchema = v.InferOutput<typeof ElectionResultItemSchema>

export const ElectionResultListItemSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: v.nullable(v.array(ElectionResultSchema)),
  }),
)

export type ElectionResultListItemSchema = v.InferOutput<typeof ElectionResultListItemSchema>

export const GenericReferenceDataSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type GenericReferenceDataSchema = v.InferOutput<typeof GenericReferenceDataSchema>

export const GovernmentOppositionPostHolderSchema = v.partial(
  v.strictObject({
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isPaid: v.boolean(),
    layingMinisterName: v.nullable(v.string()),
    member: MemberItemSchema,
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type GovernmentOppositionPostHolderSchema = v.InferOutput<
  typeof GovernmentOppositionPostHolderSchema
>

export const PostTypeSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type PostTypeSchema = v.InferOutput<typeof PostTypeSchema>

export const GovernmentOppositionPostSchema = v.partial(
  v.strictObject({
    createdWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    governmentDepartments: v.nullable(v.array(GovernmentDepartmentSchema)),
    hansardName: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    postHolders: v.nullable(v.array(GovernmentOppositionPostHolderSchema)),
    type: PostTypeSchema,
  }),
)

export type GovernmentOppositionPostSchema = v.InferOutput<typeof GovernmentOppositionPostSchema>

export const GovernmentOppositionPostItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: GovernmentOppositionPostSchema }),
)

export type GovernmentOppositionPostItemSchema = v.InferOutput<
  typeof GovernmentOppositionPostItemSchema
>

export const GroupedQuestionSchema = v.partial(
  v.strictObject({
    dateTabled: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    questionUin: v.nullable(v.string()),
  }),
)

export type GroupedQuestionSchema = v.InferOutput<typeof GroupedQuestionSchema>

export const LocationTypeSchema = v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)])

export type LocationTypeSchema = v.InferOutput<typeof LocationTypeSchema>

export const LocationContextSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    type: LocationTypeSchema,
    typeName: v.nullable(v.string()),
  }),
)

export type LocationContextSchema = v.InferOutput<typeof LocationContextSchema>

export const PartySeatCountSchema = v.partial(
  v.strictObject({
    female: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    male: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    nonBinary: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    party: PartySchema,
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PartySeatCountSchema = v.InferOutput<typeof PartySeatCountSchema>

export const LocationSchema = v.partial(
  v.strictObject({
    childContexts: v.nullable(v.array(LocationContextSchema)),
    context: LocationContextSchema,
    parentContext: LocationContextSchema,
    stateOfTheParties: v.nullable(v.array(PartySeatCountSchema)),
  }),
)

export type LocationSchema = v.InferOutput<typeof LocationSchema>

export const LocationItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: LocationSchema }),
)

export type LocationItemSchema = v.InferOutput<typeof LocationItemSchema>

export const LordsByTypeSchema = v.partial(
  v.strictObject({
    bishop: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hereditary: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    life: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    party: PartySchema,
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type LordsByTypeSchema = v.InferOutput<typeof LordsByTypeSchema>

export const LordsByTypeItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: LordsByTypeSchema }),
)

export type LordsByTypeItemSchema = v.InferOutput<typeof LordsByTypeItemSchema>

export const LordsByTypeMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(LordsByTypeItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type LordsByTypeMembersServiceSearchResultSchema = v.InferOutput<
  typeof LordsByTypeMembersServiceSearchResultSchema
>

export const MemberBiographySchema = v.partial(
  v.strictObject({
    committeeMemberships: v.nullable(v.array(BiographyItemSchema)),
    electionsContested: v.nullable(v.array(BiographyItemSchema)),
    governmentPosts: v.nullable(v.array(BiographyItemSchema)),
    houseMemberships: v.nullable(v.array(BiographyItemSchema)),
    oppositionPosts: v.nullable(v.array(BiographyItemSchema)),
    otherPosts: v.nullable(v.array(BiographyItemSchema)),
    partyAffiliations: v.nullable(v.array(BiographyItemSchema)),
    representations: v.nullable(v.array(BiographyItemSchema)),
  }),
)

export type MemberBiographySchema = v.InferOutput<typeof MemberBiographySchema>

export const MemberBiographyItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MemberBiographySchema }),
)

export type MemberBiographyItemSchema = v.InferOutput<typeof MemberBiographyItemSchema>

export const MemberFocusSchema = v.partial(
  v.strictObject({ category: v.nullable(v.string()), focus: v.nullable(v.array(v.string())) }),
)

export type MemberFocusSchema = v.InferOutput<typeof MemberFocusSchema>

export const MemberFocusListItemSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: v.nullable(v.array(MemberFocusSchema)),
  }),
)

export type MemberFocusListItemSchema = v.InferOutput<typeof MemberFocusListItemSchema>

export const MemberNameSchema = v.partial(
  v.strictObject({
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nameAddressAs: v.nullable(v.string()),
    nameDisplayAs: v.nullable(v.string()),
    nameFullTitle: v.nullable(v.string()),
    nameListAs: v.nullable(v.string()),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type MemberNameSchema = v.InferOutput<typeof MemberNameSchema>

export const MemberPartySchema = v.partial(
  v.strictObject({
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    party: PartySchema,
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type MemberPartySchema = v.InferOutput<typeof MemberPartySchema>

export const MemberHistorySchema = v.partial(
  v.strictObject({
    houseMembershipHistory: v.nullable(v.array(HouseMembershipSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    nameHistory: v.nullable(v.array(MemberNameSchema)),
    partyHistory: v.nullable(v.array(MemberPartySchema)),
    thumbnailUrl: v.nullable(v.string()),
  }),
)

export type MemberHistorySchema = v.InferOutput<typeof MemberHistorySchema>

export const MemberHistoryItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MemberHistorySchema }),
)

export type MemberHistoryItemSchema = v.InferOutput<typeof MemberHistoryItemSchema>

export const MemberMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(MemberItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MemberMembersServiceSearchResultSchema = v.InferOutput<
  typeof MemberMembersServiceSearchResultSchema
>

type RegisteredInterestType = {
  childInterests?: (RegisteredInterestType[] | null) | undefined
  createdWhen?: (string | null) | undefined
  deletedWhen?: (string | null) | undefined
  id?: number | undefined
  interest?: (string | null) | undefined
  isCorrection?: boolean | undefined
  lastAmendedWhen?: (string | null) | undefined
}

export const RegisteredInterestSchema: v.GenericSchema<RegisteredInterestType> = v.partial(
  v.strictObject({
    childInterests: v.nullable(v.array(v.lazy(() => RegisteredInterestSchema))),
    createdWhen: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deletedWhen: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    interest: v.nullable(v.string()),
    isCorrection: v.boolean(),
    lastAmendedWhen: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type RegisteredInterestSchema = v.InferOutput<typeof RegisteredInterestSchema>

export const RegisteredInterestCategorySchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    interests: v.nullable(v.array(RegisteredInterestSchema)),
    name: v.nullable(v.string()),
    sortOrder: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type RegisteredInterestCategorySchema = v.InferOutput<
  typeof RegisteredInterestCategorySchema
>

export const MembersInterestsSchema = v.partial(
  v.strictObject({
    interestCategories: v.nullable(v.array(RegisteredInterestCategorySchema)),
    member: MemberSchema,
  }),
)

export type MembersInterestsSchema = v.InferOutput<typeof MembersInterestsSchema>

export const MembersInterestsItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MembersInterestsSchema }),
)

export type MembersInterestsItemSchema = v.InferOutput<typeof MembersInterestsItemSchema>

export const MembersInterestsMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(MembersInterestsItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MembersInterestsMembersServiceSearchResultSchema = v.InferOutput<
  typeof MembersInterestsMembersServiceSearchResultSchema
>

export const StaffSchema = v.partial(
  v.strictObject({
    details: v.nullable(v.string()),
    forename: v.nullable(v.string()),
    surname: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type StaffSchema = v.InferOutput<typeof StaffSchema>

export const MembersStaffSchema = v.partial(
  v.strictObject({ member: MemberSchema, staff: v.nullable(v.array(StaffSchema)) }),
)

export type MembersStaffSchema = v.InferOutput<typeof MembersStaffSchema>

export const MembersStaffItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: MembersStaffSchema }),
)

export type MembersStaffItemSchema = v.InferOutput<typeof MembersStaffItemSchema>

export const MembersStaffMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(MembersStaffItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MembersStaffMembersServiceSearchResultSchema = v.InferOutput<
  typeof MembersStaffMembersServiceSearchResultSchema
>

export const PartyItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: PartySchema }),
)

export type PartyItemSchema = v.InferOutput<typeof PartyItemSchema>

export const PartyMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(PartyItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PartyMembersServiceSearchResultSchema = v.InferOutput<
  typeof PartyMembersServiceSearchResultSchema
>

export const PartySeatCountItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: PartySeatCountSchema }),
)

export type PartySeatCountItemSchema = v.InferOutput<typeof PartySeatCountItemSchema>

export const PartySeatCountMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(PartySeatCountItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PartySeatCountMembersServiceSearchResultSchema = v.InferOutput<
  typeof PartySeatCountMembersServiceSearchResultSchema
>

export const PortraitCropEnumSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type PortraitCropEnumSchema = v.InferOutput<typeof PortraitCropEnumSchema>

export const RegisteredInterestCategoryListItemSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: v.nullable(v.array(RegisteredInterestCategorySchema)),
  }),
)

export type RegisteredInterestCategoryListItemSchema = v.InferOutput<
  typeof RegisteredInterestCategoryListItemSchema
>

export const StaffListItemSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: v.nullable(v.array(StaffSchema)),
  }),
)

export type StaffListItemSchema = v.InferOutput<typeof StaffListItemSchema>

export const StringItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: v.nullable(v.string()) }),
)

export type StringItemSchema = v.InferOutput<typeof StringItemSchema>

export const VoteSchema = v.partial(
  v.strictObject({
    actedAsTeller: v.boolean(),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    divisionNumber: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    house: HouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    inAffirmativeLobby: v.boolean(),
    numberAgainst: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberInFavour: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    title: v.nullable(v.string()),
  }),
)

export type VoteSchema = v.InferOutput<typeof VoteSchema>

export const VoteItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: VoteSchema }),
)

export type VoteItemSchema = v.InferOutput<typeof VoteItemSchema>

export const VoteMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(VoteItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type VoteMembersServiceSearchResultSchema = v.InferOutput<
  typeof VoteMembersServiceSearchResultSchema
>

export const WrittenQuestionSchema = v.partial(
  v.strictObject({
    answerIsCorrection: v.nullable(v.boolean()),
    answerIsHolding: v.nullable(v.boolean()),
    answerText: v.nullable(v.string()),
    answeringBody: AnsweringBodySchema,
    answeringBodyId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    answeringMember: MemberSchema,
    answeringMemberId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    askingMemberId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    attachmentCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    correctingMember: MemberSchema,
    correctingMemberId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    dateAnswered: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateForAnswer: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateTabled: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    groupedQuestions: v.nullable(v.array(v.string())),
    groupedQuestionsDates: v.nullable(v.array(GroupedQuestionSchema)),
    heading: v.nullable(v.string()),
    house: HouseSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isNamedDay: v.boolean(),
    isWithdrawn: v.boolean(),
    memberHasInterest: v.boolean(),
    questionText: v.nullable(v.string()),
    uin: v.nullable(v.string()),
  }),
)

export type WrittenQuestionSchema = v.InferOutput<typeof WrittenQuestionSchema>

export const WrittenQuestionItemSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: WrittenQuestionSchema }),
)

export type WrittenQuestionItemSchema = v.InferOutput<typeof WrittenQuestionItemSchema>

export const WrittenQuestionMembersServiceSearchResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(WrittenQuestionItemSchema)),
    links: v.nullable(v.array(LinkSchema)),
    resultContext: v.nullable(v.string()),
    skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WrittenQuestionMembersServiceSearchResultSchema = v.InferOutput<
  typeof WrittenQuestionMembersServiceSearchResultSchema
>
