import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getApiLocationBrowseLocationTypeLocationName: oc
    .route({
      method: 'GET',
      path: '/api/Location/Browse/{locationType}/{locationName}',
      tags: ['Location'],
      summary: 'Returns a list of locations, both parent and child',
      successDescription: 'Success',
    })
    .input(z.object({ locationType: LocationTypeSchema, locationName: z.string() }))
    .output(LocationItemSchema),
  getApiLocationConstituencySearch: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/Search',
      tags: ['Location'],
      summary: 'Returns a list of constituencies',
      successDescription: 'Success',
    })
    .input(
      z.object({
        searchText: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(ConstituencyMembersServiceSearchResultSchema),
  getApiLocationConstituencyId: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/{id}',
      tags: ['Location'],
      summary: 'Returns a constituency by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ConstituencyItemSchema),
  getApiLocationConstituencyIdElectionResultLatest: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/{id}/ElectionResult/Latest',
      tags: ['Location'],
      summary: 'Returns latest election result by constituency id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ElectionResultItemSchema),
  getApiLocationConstituencyIdElectionResultElectionId: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/{id}/ElectionResult/{electionId}',
      tags: ['Location'],
      summary: 'Returns an election result by constituency and election id',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        electionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ElectionResultItemSchema),
  getApiLocationConstituencyIdElectionResults: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/{id}/ElectionResults',
      tags: ['Location'],
      summary: 'Returns a list of election results by constituency ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ElectionResultListItemSchema),
  getApiLocationConstituencyIdGeometry: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/{id}/Geometry',
      tags: ['Location'],
      summary: 'Returns geometry by constituency ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(StringItemSchema),
  getApiLocationConstituencyIdRepresentations: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/{id}/Representations',
      tags: ['Location'],
      summary: 'Returns a list of representations by constituency ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ConstituencyRepresentationListItemSchema),
  getApiLocationConstituencyIdSynopsis: oc
    .route({
      method: 'GET',
      path: '/api/Location/Constituency/{id}/Synopsis',
      tags: ['Location'],
      summary: 'Returns a synopsis by constituency ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(StringItemSchema),
  getApiLordsInterestsRegister: oc
    .route({
      method: 'GET',
      path: '/api/LordsInterests/Register',
      tags: ['LordsInterests'],
      summary: 'Returns a list of registered interests',
      successDescription: 'Success',
    })
    .input(
      z.object({
        searchTerm: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeDeleted: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(MembersInterestsMembersServiceSearchResultSchema),
  getApiLordsInterestsStaff: oc
    .route({
      method: 'GET',
      path: '/api/LordsInterests/Staff',
      tags: ['LordsInterests'],
      summary: 'Returns a list of staff',
      successDescription: 'Success',
    })
    .input(
      z.object({
        searchTerm: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(MembersStaffMembersServiceSearchResultSchema),
  getApiMembersHistory: oc
    .route({
      method: 'GET',
      path: '/api/Members/History',
      tags: ['Members'],
      summary: 'Return members by ID with list of their historical names, parties and memberships',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(MemberHistoryItemSchema)),
  getApiMembersSearch: oc
    .route({
      method: 'GET',
      path: '/api/Members/Search',
      tags: ['Members'],
      summary: 'Returns a list of current members of the Commons or Lords',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z.string().exactOptional(),
        Location: z.string().exactOptional(),
        PostTitle: z.string().exactOptional(),
        PartyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        House: HouseSchema.exactOptional(),
        ConstituencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        NameStartsWith: z.string().exactOptional(),
        Gender: z.string().exactOptional(),
        MembershipStartedSince: z.iso.datetime({ offset: true }).exactOptional(),
        'MembershipEnded.MembershipEndedSince': z.iso.datetime({ offset: true }).exactOptional(),
        'MembershipEnded.MembershipEndReasonIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'MembershipInDateRange.WasMemberOnOrAfter': z.iso
          .datetime({ offset: true })
          .exactOptional(),
        'MembershipInDateRange.WasMemberOnOrBefore': z.iso
          .datetime({ offset: true })
          .exactOptional(),
        'MembershipInDateRange.WasMemberOfHouse': HouseSchema.exactOptional(),
        IsEligible: z.stringbool().exactOptional(),
        IsCurrentMember: z.stringbool().exactOptional(),
        PolicyInterestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Experience: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(MemberMembersServiceSearchResultSchema),
  getApiMembersSearchHistorical: oc
    .route({
      method: 'GET',
      path: '/api/Members/SearchHistorical',
      tags: ['Members'],
      summary: 'Returns a list of members of the Commons or Lords',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        dateToSearchFor: z.iso.datetime({ offset: true }).exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(MemberMembersServiceSearchResultSchema),
  getApiMembersId: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}',
      tags: ['Members'],
      summary: 'Return member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        detailsForDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(MemberItemSchema),
  getApiMembersIdBiography: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Biography',
      tags: ['Members'],
      summary: 'Return biography of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MemberBiographyItemSchema),
  getApiMembersIdContact: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Contact',
      tags: ['Members'],
      summary: 'Return list of contact details of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ContactInformationListItemSchema),
  getApiMembersIdContributionSummary: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/ContributionSummary',
      tags: ['Members'],
      summary: 'Return contribution summary of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(DebateContributionMembersServiceSearchResultSchema),
  getApiMembersIdEdms: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Edms',
      tags: ['Members'],
      summary: 'Return list of early day motions of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(EarlyDayMotionMembersServiceSearchResultSchema),
  getApiMembersIdExperience: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Experience',
      tags: ['Members'],
      summary: 'Return experience of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(BiographyExperienceListItemSchema),
  getApiMembersIdFocus: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Focus',
      tags: ['Members'],
      summary: 'Return list of areas of focus of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(MemberFocusListItemSchema),
  getApiMembersIdLatestElectionResult: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/LatestElectionResult',
      tags: ['Members'],
      summary: 'Return latest election result of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ElectionResultItemSchema),
  getApiMembersIdPortrait: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Portrait',
      tags: ['Members'],
      summary: 'Return portrait of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        cropType: PortraitCropEnumSchema.exactOptional(),
        webVersion: z.stringbool().default(true).exactOptional(),
      }),
    ),
  getApiMembersIdPortraitUrl: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/PortraitUrl',
      tags: ['Members'],
      summary: 'Return portrait url of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(StringItemSchema),
  getApiMembersIdRegisteredInterests: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/RegisteredInterests',
      tags: ['Members'],
      summary: 'Return list of registered interests of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        house: HouseSchema.exactOptional(),
      }),
    )
    .output(RegisteredInterestCategoryListItemSchema),
  getApiMembersIdStaff: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Staff',
      tags: ['Members'],
      summary: 'Return list of staff of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(StaffListItemSchema),
  getApiMembersIdSynopsis: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Synopsis',
      tags: ['Members'],
      summary: 'Return synopsis of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(StringItemSchema),
  getApiMembersIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Thumbnail',
      tags: ['Members'],
      summary: 'Return thumbnail of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiMembersIdThumbnailUrl: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/ThumbnailUrl',
      tags: ['Members'],
      summary: 'Return thumbnail url of member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(StringItemSchema),
  getApiMembersIdVoting: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/Voting',
      tags: ['Members'],
      summary: 'Return list of votes by member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        house: HouseSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(VoteMembersServiceSearchResultSchema),
  getApiMembersIdWrittenQuestions: oc
    .route({
      method: 'GET',
      path: '/api/Members/{id}/WrittenQuestions',
      tags: ['Members'],
      summary: 'Return list of written questions by member by ID',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(WrittenQuestionMembersServiceSearchResultSchema),
  getApiPartiesGetActiveHouse: oc
    .route({
      method: 'GET',
      path: '/api/Parties/GetActive/{house}',
      tags: ['Parties'],
      summary: 'Returns a list of current parties with at least one active member.',
      successDescription: 'Success',
    })
    .input(z.object({ house: HouseSchema }))
    .output(PartyMembersServiceSearchResultSchema),
  getApiPartiesLordsByTypeForDate: oc
    .route({
      method: 'GET',
      path: '/api/Parties/LordsByType/{forDate}',
      tags: ['Parties'],
      summary: 'Returns the composition of the House of Lords by peerage type.',
      successDescription: 'Success',
    })
    .input(z.object({ forDate: z.iso.datetime({ offset: true }) }))
    .output(LordsByTypeMembersServiceSearchResultSchema),
  getApiPartiesStateOfThePartiesHouseForDate: oc
    .route({
      method: 'GET',
      path: '/api/Parties/StateOfTheParties/{house}/{forDate}',
      tags: ['Parties'],
      summary: 'Returns current state of parties',
      successDescription: 'Success',
    })
    .input(z.object({ house: HouseSchema, forDate: z.iso.datetime({ offset: true }) }))
    .output(PartySeatCountMembersServiceSearchResultSchema),
  getApiPostsDepartmentsType: oc
    .route({
      method: 'GET',
      path: '/api/Posts/Departments/{type}',
      tags: ['Posts'],
      summary: 'Returns a list of departments.',
      successDescription: 'Success',
    })
    .input(z.object({ type: PostTypeSchema }))
    .output(z.array(GovernmentDepartmentSchema)),
  getApiPostsGovernmentPosts: oc
    .route({
      method: 'GET',
      path: '/api/Posts/GovernmentPosts',
      tags: ['Posts'],
      summary: 'Returns a list of government posts.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        departmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(GovernmentOppositionPostItemSchema)),
  getApiPostsOppositionPosts: oc
    .route({
      method: 'GET',
      path: '/api/Posts/OppositionPosts',
      tags: ['Posts'],
      summary: 'Returns a list of opposition posts.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        departmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(GovernmentOppositionPostItemSchema)),
  getApiPostsSpeakerAndDeputiesForDate: oc
    .route({
      method: 'GET',
      path: '/api/Posts/SpeakerAndDeputies/{forDate}',
      tags: ['Posts'],
      summary: 'Returns a list containing the speaker and deputy speakers.',
      successDescription: 'Success',
    })
    .input(z.object({ forDate: z.iso.datetime({ offset: true }) }))
    .output(z.array(MemberItemSchema)),
  getApiPostsSpokespersons: oc
    .route({
      method: 'GET',
      path: '/api/Posts/Spokespersons',
      tags: ['Posts'],
      summary: 'Returns a list of spokespersons.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        partyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(GovernmentOppositionPostItemSchema)),
  getApiReferenceAnsweringBodies: oc
    .route({
      method: 'GET',
      path: '/api/Reference/AnsweringBodies',
      tags: ['Reference'],
      summary: 'Returns a list of answering bodies.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nameContains: z.string().exactOptional(),
      }),
    )
    .output(z.array(AnsweringBodySchema)),
  getApiReferenceDepartments: oc
    .route({
      method: 'GET',
      path: '/api/Reference/Departments',
      tags: ['Reference'],
      summary: 'Returns a list of departments.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nameContains: z.string().exactOptional(),
      }),
    )
    .output(z.array(GovernmentDepartmentSchema)),
  getApiReferenceDepartmentsIdLogo: oc
    .route({
      method: 'GET',
      path: '/api/Reference/Departments/{id}/Logo',
      tags: ['Reference'],
      summary: 'Returns department logo.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getApiReferencePolicyInterests: oc
    .route({
      method: 'GET',
      path: '/api/Reference/PolicyInterests',
      tags: ['Reference'],
      summary: 'Returns a list of policy interest.',
      successDescription: 'Success',
    })
    .output(z.array(GenericReferenceDataSchema)),
}
