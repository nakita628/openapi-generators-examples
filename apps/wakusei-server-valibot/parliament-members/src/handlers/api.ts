import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnsweringBodySchema,
  BiographyExperienceListItemSchema,
  ConstituencyItemSchema,
  ConstituencyMembersServiceSearchResultSchema,
  ConstituencyRepresentationListItemSchema,
  ContactInformationListItemSchema,
  DebateContributionMembersServiceSearchResultSchema,
  EarlyDayMotionMembersServiceSearchResultSchema,
  ElectionResultItemSchema,
  ElectionResultListItemSchema,
  GenericReferenceDataSchema,
  GovernmentDepartmentSchema,
  GovernmentOppositionPostItemSchema,
  HouseSchema,
  LocationItemSchema,
  LocationTypeSchema,
  LordsByTypeMembersServiceSearchResultSchema,
  MemberBiographyItemSchema,
  MemberFocusListItemSchema,
  MemberHistoryItemSchema,
  MemberItemSchema,
  MemberMembersServiceSearchResultSchema,
  MembersInterestsMembersServiceSearchResultSchema,
  MembersStaffMembersServiceSearchResultSchema,
  PartyMembersServiceSearchResultSchema,
  PartySeatCountMembersServiceSearchResultSchema,
  PortraitCropEnumSchema,
  PostTypeSchema,
  RegisteredInterestCategoryListItemSchema,
  StaffListItemSchema,
  StringItemSchema,
  VoteMembersServiceSearchResultSchema,
  WrittenQuestionMembersServiceSearchResultSchema,
} from '../components'

export const getApiLocationBrowseLocationTypeLocationName = os
  .route({
    method: 'GET',
    path: '/api/Location/Browse/{locationType}/{locationName}',
    tags: ['Location'],
    summary: 'Returns a list of locations, both parent and child',
    successDescription: 'Success',
  })
  .input(v.object({ locationType: LocationTypeSchema, locationName: v.string() }))
  .output(LocationItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencySearch = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/Search',
    tags: ['Location'],
    summary: 'Returns a list of constituencies',
    successDescription: 'Success',
  })
  .input(
    v.object({
      searchText: v.optional(v.string()),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(ConstituencyMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencyId = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/{id}',
    tags: ['Location'],
    summary: 'Returns a constituency by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConstituencyItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencyIdElectionResultLatest = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/{id}/ElectionResult/Latest',
    tags: ['Location'],
    summary: 'Returns latest election result by constituency id',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ElectionResultItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencyIdElectionResultElectionId = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/{id}/ElectionResult/{electionId}',
    tags: ['Location'],
    summary: 'Returns an election result by constituency and election id',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      electionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ElectionResultItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencyIdElectionResults = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/{id}/ElectionResults',
    tags: ['Location'],
    summary: 'Returns a list of election results by constituency ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ElectionResultListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencyIdGeometry = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/{id}/Geometry',
    tags: ['Location'],
    summary: 'Returns geometry by constituency ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(StringItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencyIdRepresentations = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/{id}/Representations',
    tags: ['Location'],
    summary: 'Returns a list of representations by constituency ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConstituencyRepresentationListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLocationConstituencyIdSynopsis = os
  .route({
    method: 'GET',
    path: '/api/Location/Constituency/{id}/Synopsis',
    tags: ['Location'],
    summary: 'Returns a synopsis by constituency ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(StringItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLordsInterestsRegister = os
  .route({
    method: 'GET',
    path: '/api/LordsInterests/Register',
    tags: ['LordsInterests'],
    summary: 'Returns a list of registered interests',
    successDescription: 'Success',
  })
  .input(
    v.object({
      searchTerm: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      includeDeleted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(MembersInterestsMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLordsInterestsStaff = os
  .route({
    method: 'GET',
    path: '/api/LordsInterests/Staff',
    tags: ['LordsInterests'],
    summary: 'Returns a list of staff',
    successDescription: 'Success',
  })
  .input(
    v.object({
      searchTerm: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(MembersStaffMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersHistory = os
  .route({
    method: 'GET',
    path: '/api/Members/History',
    tags: ['Members'],
    summary: 'Return members by ID with list of their historical names, parties and memberships',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.array(MemberHistoryItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersSearch = os
  .route({
    method: 'GET',
    path: '/api/Members/Search',
    tags: ['Members'],
    summary: 'Returns a list of current members of the Commons or Lords',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.optional(v.string()),
      Location: v.optional(v.string()),
      PostTitle: v.optional(v.string()),
      PartyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      House: v.optional(HouseSchema),
      ConstituencyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      NameStartsWith: v.optional(v.string()),
      Gender: v.optional(v.string()),
      MembershipStartedSince: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'MembershipEnded.MembershipEndedSince': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'MembershipEnded.MembershipEndReasonIds': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      ),
      'MembershipInDateRange.WasMemberOnOrAfter': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'MembershipInDateRange.WasMemberOnOrBefore': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'MembershipInDateRange.WasMemberOfHouse': v.optional(HouseSchema),
      IsEligible: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      IsCurrentMember: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PolicyInterestId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      Experience: v.optional(v.string()),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(MemberMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersSearchHistorical = os
  .route({
    method: 'GET',
    path: '/api/Members/SearchHistorical',
    tags: ['Members'],
    summary: 'Returns a list of members of the Commons or Lords',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      dateToSearchFor: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(MemberMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersId = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}',
    tags: ['Members'],
    summary: 'Return member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      detailsForDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(MemberItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdBiography = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Biography',
    tags: ['Members'],
    summary: 'Return biography of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(MemberBiographyItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdContact = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Contact',
    tags: ['Members'],
    summary: 'Return list of contact details of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ContactInformationListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdContributionSummary = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/ContributionSummary',
    tags: ['Members'],
    summary: 'Return contribution summary of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(DebateContributionMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdEdms = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Edms',
    tags: ['Members'],
    summary: 'Return list of early day motions of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(EarlyDayMotionMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdExperience = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Experience',
    tags: ['Members'],
    summary: 'Return experience of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BiographyExperienceListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdFocus = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Focus',
    tags: ['Members'],
    summary: 'Return list of areas of focus of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(MemberFocusListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdLatestElectionResult = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/LatestElectionResult',
    tags: ['Members'],
    summary: 'Return latest election result of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ElectionResultItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdPortrait = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Portrait',
    tags: ['Members'],
    summary: 'Return portrait of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cropType: v.optional(PortraitCropEnumSchema),
      webVersion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdPortraitUrl = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/PortraitUrl',
    tags: ['Members'],
    summary: 'Return portrait url of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(StringItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdRegisteredInterests = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/RegisteredInterests',
    tags: ['Members'],
    summary: 'Return list of registered interests of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      house: v.optional(HouseSchema),
    }),
  )
  .output(RegisteredInterestCategoryListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdStaff = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Staff',
    tags: ['Members'],
    summary: 'Return list of staff of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(StaffListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdSynopsis = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Synopsis',
    tags: ['Members'],
    summary: 'Return synopsis of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(StringItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Thumbnail',
    tags: ['Members'],
    summary: 'Return thumbnail of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdThumbnailUrl = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/ThumbnailUrl',
    tags: ['Members'],
    summary: 'Return thumbnail url of member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(StringItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdVoting = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/Voting',
    tags: ['Members'],
    summary: 'Return list of votes by member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      house: HouseSchema,
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(VoteMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembersIdWrittenQuestions = os
  .route({
    method: 'GET',
    path: '/api/Members/{id}/WrittenQuestions',
    tags: ['Members'],
    summary: 'Return list of written questions by member by ID',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(WrittenQuestionMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPartiesGetActiveHouse = os
  .route({
    method: 'GET',
    path: '/api/Parties/GetActive/{house}',
    tags: ['Parties'],
    summary: 'Returns a list of current parties with at least one active member.',
    successDescription: 'Success',
  })
  .input(v.object({ house: HouseSchema }))
  .output(PartyMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPartiesLordsByTypeForDate = os
  .route({
    method: 'GET',
    path: '/api/Parties/LordsByType/{forDate}',
    tags: ['Parties'],
    summary: 'Returns the composition of the House of Lords by peerage type.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      forDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .output(LordsByTypeMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPartiesStateOfThePartiesHouseForDate = os
  .route({
    method: 'GET',
    path: '/api/Parties/StateOfTheParties/{house}/{forDate}',
    tags: ['Parties'],
    summary: 'Returns current state of parties',
    successDescription: 'Success',
  })
  .input(
    v.object({
      house: HouseSchema,
      forDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .output(PartySeatCountMembersServiceSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsDepartmentsType = os
  .route({
    method: 'GET',
    path: '/api/Posts/Departments/{type}',
    tags: ['Posts'],
    summary: 'Returns a list of departments.',
    successDescription: 'Success',
  })
  .input(v.object({ type: PostTypeSchema }))
  .output(v.array(GovernmentDepartmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsGovernmentPosts = os
  .route({
    method: 'GET',
    path: '/api/Posts/GovernmentPosts',
    tags: ['Posts'],
    summary: 'Returns a list of government posts.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      departmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(GovernmentOppositionPostItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsOppositionPosts = os
  .route({
    method: 'GET',
    path: '/api/Posts/OppositionPosts',
    tags: ['Posts'],
    summary: 'Returns a list of opposition posts.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      departmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(GovernmentOppositionPostItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsSpeakerAndDeputiesForDate = os
  .route({
    method: 'GET',
    path: '/api/Posts/SpeakerAndDeputies/{forDate}',
    tags: ['Posts'],
    summary: 'Returns a list containing the speaker and deputy speakers.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      forDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .output(v.array(MemberItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsSpokespersons = os
  .route({
    method: 'GET',
    path: '/api/Posts/Spokespersons',
    tags: ['Posts'],
    summary: 'Returns a list of spokespersons.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      partyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(GovernmentOppositionPostItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReferenceAnsweringBodies = os
  .route({
    method: 'GET',
    path: '/api/Reference/AnsweringBodies',
    tags: ['Reference'],
    summary: 'Returns a list of answering bodies.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      nameContains: v.optional(v.string()),
    }),
  )
  .output(v.array(AnsweringBodySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReferenceDepartments = os
  .route({
    method: 'GET',
    path: '/api/Reference/Departments',
    tags: ['Reference'],
    summary: 'Returns a list of departments.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      nameContains: v.optional(v.string()),
    }),
  )
  .output(v.array(GovernmentDepartmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReferenceDepartmentsIdLogo = os
  .route({
    method: 'GET',
    path: '/api/Reference/Departments/{id}/Logo',
    tags: ['Reference'],
    summary: 'Returns department logo.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReferencePolicyInterests = os
  .route({
    method: 'GET',
    path: '/api/Reference/PolicyInterests',
    tags: ['Reference'],
    summary: 'Returns a list of policy interest.',
    successDescription: 'Success',
  })
  .output(v.array(GenericReferenceDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
