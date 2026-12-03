import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ locationType: LocationTypeSchema, locationName: type('string') }))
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
    type({
      'searchText?': type('string'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      electionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'searchTerm?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'searchTerm?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    }),
  )
  .output(type(MemberHistoryItemSchema).array())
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
    type({
      'Name?': type('string'),
      'Location?': type('string'),
      'PostTitle?': type('string'),
      'PartyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'House?': HouseSchema,
      'ConstituencyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'NameStartsWith?': type('string'),
      'Gender?': type('string'),
      'MembershipStartedSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipEnded.MembershipEndedSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipEnded.MembershipEndReasonIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'MembershipInDateRange.WasMemberOnOrAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipInDateRange.WasMemberOnOrBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'MembershipInDateRange.WasMemberOfHouse?': HouseSchema,
      'IsEligible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'IsCurrentMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PolicyInterestId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Experience?': type('string'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'name?': type('string'),
      'dateToSearchFor?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'detailsForDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cropType?': PortraitCropEnumSchema,
      'webVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'house?': HouseSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      house: HouseSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ house: HouseSchema }))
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
    type({
      forDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      house: HouseSchema,
      forDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ type: PostTypeSchema }))
  .output(type(GovernmentDepartmentSchema).array())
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
    type({
      'departmentId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(GovernmentOppositionPostItemSchema).array())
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
    type({
      'departmentId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(GovernmentOppositionPostItemSchema).array())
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
    type({
      forDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(type(MemberItemSchema).array())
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
    type({
      'partyId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(GovernmentOppositionPostItemSchema).array())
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
    type({
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nameContains?': type('string'),
    }),
  )
  .output(type(AnsweringBodySchema).array())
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
    type({
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nameContains?': type('string'),
    }),
  )
  .output(type(GovernmentDepartmentSchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .output(type(GenericReferenceDataSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
