import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLocationBrowseLocationTypeLocationName: t.procedure
    .input(z.object({ locationType: LocationTypeSchema, locationName: z.string() }))
    .output(LocationItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencySearch: t.procedure
    .input(
      z.object({
        searchText: z.string().exactOptional(),
        skip: z.int32().default(0).exactOptional(),
        take: z.int32().default(20).exactOptional(),
      }),
    )
    .output(ConstituencyMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencyId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ConstituencyItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencyIdElectionResultLatest: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ElectionResultItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencyIdElectionResultElectionId: t.procedure
    .input(z.object({ id: z.int32(), electionId: z.int32() }))
    .output(ElectionResultItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencyIdElectionResults: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ElectionResultListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencyIdGeometry: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(StringItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencyIdRepresentations: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ConstituencyRepresentationListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationConstituencyIdSynopsis: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(StringItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLordsInterestsRegister: t.procedure
    .input(
      z.object({
        searchTerm: z.string().exactOptional(),
        page: z.int32().exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(MembersInterestsMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLordsInterestsStaff: t.procedure
    .input(z.object({ searchTerm: z.string().exactOptional(), page: z.int32().exactOptional() }))
    .output(MembersStaffMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersHistory: t.procedure
    .input(z.object({ ids: z.array(z.int32()).exactOptional() }))
    .output(z.array(MemberHistoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersSearch: t.procedure
    .input(
      z.object({
        Name: z.string().exactOptional(),
        Location: z.string().exactOptional(),
        PostTitle: z.string().exactOptional(),
        PartyId: z.int32().exactOptional(),
        House: HouseSchema.exactOptional(),
        ConstituencyId: z.int32().exactOptional(),
        NameStartsWith: z.string().exactOptional(),
        Gender: z.string().exactOptional(),
        MembershipStartedSince: z.iso.datetime({ offset: true }).exactOptional(),
        'MembershipEnded.MembershipEndedSince': z.iso.datetime({ offset: true }).exactOptional(),
        'MembershipEnded.MembershipEndReasonIds': z.array(z.int32()).exactOptional(),
        'MembershipInDateRange.WasMemberOnOrAfter': z.iso
          .datetime({ offset: true })
          .exactOptional(),
        'MembershipInDateRange.WasMemberOnOrBefore': z.iso
          .datetime({ offset: true })
          .exactOptional(),
        'MembershipInDateRange.WasMemberOfHouse': HouseSchema.exactOptional(),
        IsEligible: z.boolean().exactOptional(),
        IsCurrentMember: z.boolean().exactOptional(),
        PolicyInterestId: z.int32().exactOptional(),
        Experience: z.string().exactOptional(),
        skip: z.int32().default(0).exactOptional(),
        take: z.int32().default(20).exactOptional(),
      }),
    )
    .output(MemberMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersSearchHistorical: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        dateToSearchFor: z.iso.datetime({ offset: true }).exactOptional(),
        skip: z.int32().default(0).exactOptional(),
        take: z.int32().default(20).exactOptional(),
      }),
    )
    .output(MemberMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersId: t.procedure
    .input(
      z.object({ id: z.int32(), detailsForDate: z.iso.datetime({ offset: true }).exactOptional() }),
    )
    .output(MemberItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdBiography: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MemberBiographyItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdContact: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ContactInformationListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdContributionSummary: t.procedure
    .input(z.object({ id: z.int32(), page: z.int32().exactOptional() }))
    .output(DebateContributionMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdEdms: t.procedure
    .input(z.object({ id: z.int32(), page: z.int32().exactOptional() }))
    .output(EarlyDayMotionMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdExperience: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(BiographyExperienceListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdFocus: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MemberFocusListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdLatestElectionResult: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ElectionResultItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdPortrait: t.procedure
    .input(
      z.object({
        id: z.int32(),
        cropType: PortraitCropEnumSchema.exactOptional(),
        webVersion: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdPortraitUrl: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(StringItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdRegisteredInterests: t.procedure
    .input(z.object({ id: z.int32(), house: HouseSchema.exactOptional() }))
    .output(RegisteredInterestCategoryListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdStaff: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(StaffListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdSynopsis: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(StringItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdThumbnail: t.procedure.input(z.object({ id: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMembersIdThumbnailUrl: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(StringItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdVoting: t.procedure
    .input(z.object({ id: z.int32(), house: HouseSchema, page: z.int32().exactOptional() }))
    .output(VoteMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembersIdWrittenQuestions: t.procedure
    .input(z.object({ id: z.int32(), page: z.int32().exactOptional() }))
    .output(WrittenQuestionMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartiesGetActiveHouse: t.procedure
    .input(z.object({ house: HouseSchema }))
    .output(PartyMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartiesLordsByTypeForDate: t.procedure
    .input(z.object({ forDate: z.iso.datetime({ offset: true }) }))
    .output(LordsByTypeMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartiesStateOfThePartiesHouseForDate: t.procedure
    .input(z.object({ house: HouseSchema, forDate: z.iso.datetime({ offset: true }) }))
    .output(PartySeatCountMembersServiceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsDepartmentsType: t.procedure
    .input(z.object({ type: PostTypeSchema }))
    .output(z.array(GovernmentDepartmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsGovernmentPosts: t.procedure
    .input(z.object({ departmentId: z.int32().exactOptional() }))
    .output(z.array(GovernmentOppositionPostItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsOppositionPosts: t.procedure
    .input(z.object({ departmentId: z.int32().exactOptional() }))
    .output(z.array(GovernmentOppositionPostItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsSpeakerAndDeputiesForDate: t.procedure
    .input(z.object({ forDate: z.iso.datetime({ offset: true }) }))
    .output(z.array(MemberItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsSpokespersons: t.procedure
    .input(z.object({ partyId: z.int32().exactOptional() }))
    .output(z.array(GovernmentOppositionPostItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReferenceAnsweringBodies: t.procedure
    .input(z.object({ id: z.int32().exactOptional(), nameContains: z.string().exactOptional() }))
    .output(z.array(AnsweringBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReferenceDepartments: t.procedure
    .input(z.object({ id: z.int32().exactOptional(), nameContains: z.string().exactOptional() }))
    .output(z.array(GovernmentDepartmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReferenceDepartmentsIdLogo: t.procedure.input(z.object({ id: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReferencePolicyInterests: t.procedure
    .output(z.array(GenericReferenceDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
