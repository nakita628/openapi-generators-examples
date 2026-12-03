import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivityEntryForApiContractPartialFindResultSchema,
  ActivityEntryOptionalFieldsSchema,
  ActivityEntrySortRuleSchema,
  AdvancedSearchFilterParamsSchema,
  AlbumForApiContractPartialFindResultSchema,
  AlbumForApiContractSchema,
  AlbumForUserForApiContractPartialFindResultSchema,
  AlbumForUserForApiContractSchema,
  AlbumOptionalFieldsSchema,
  AlbumReviewContractSchema,
  AlbumSortRuleSchema,
  ArtistAlbumParticipationStatusSchema,
  ArtistForApiContractPartialFindResultSchema,
  ArtistForApiContractSchema,
  ArtistForUserForApiContractPartialFindResultSchema,
  ArtistForUserForApiContractSchema,
  ArtistOptionalFieldsSchema,
  ArtistRelationsFieldsSchema,
  ArtistSortRuleSchema,
  ArtistTypeSchema,
  CommentForApiContractPartialFindResultSchema,
  CommentForApiContractSchema,
  CommentOptionalFieldsSchema,
  CommentSortRuleSchema,
  ContentLanguagePreferenceSchema,
  DiscTypeSchema,
  DiscussionFolderContractSchema,
  DiscussionFolderOptionalFieldsSchema,
  DiscussionTopicContractPartialFindResultSchema,
  DiscussionTopicContractSchema,
  DiscussionTopicOptionalFieldsSchema,
  DiscussionTopicSortRuleSchema,
  DistanceUnitSchema,
  EntryEditDataContractSchema,
  EntryEditEventSchema,
  EntryForApiContractPartialFindResultSchema,
  EntryForApiContractSchema,
  EntryOptionalFieldsSchema,
  EntrySortRuleSchema,
  EntryStatusSchema,
  EntryTypeSchema,
  EntryTypesSchema,
  EventCategorySchema,
  EventReportTypeSchema,
  EventSortRuleSchema,
  LogicalGroupingSchema,
  LyricsForSongContractSchema,
  MediaTypeSchema,
  NameMatchModeSchema,
  PVForSongContractPartialFindResultSchema,
  PVServiceSchema,
  PVServicesSchema,
  PurchaseStatusSchema,
  PurchaseStatusesSchema,
  RatedSongForUserForApiContractPartialFindResultSchema,
  RatedSongForUserForApiContractSchema,
  RatedSongForUserSortRuleSchema,
  RelatedSongsContractSchema,
  ReleaseEventForApiContractPartialFindResultSchema,
  ReleaseEventForApiContractSchema,
  ReleaseEventOptionalFieldsSchema,
  ReleaseEventSeriesForApiContractPartialFindResultSchema,
  ReleaseEventSeriesForApiContractSchema,
  ReleaseEventSeriesForEditForApiContractSchema,
  ReleaseEventSeriesOptionalFieldsSchema,
  SongForApiContractPartialFindResultSchema,
  SongForApiContractSchema,
  SongInAlbumForApiContractSchema,
  SongInListForApiContractPartialFindResultSchema,
  SongListFeaturedCategorySchema,
  SongListForApiContractPartialFindResultSchema,
  SongListForEditForApiContractSchema,
  SongListOptionalFieldsSchema,
  SongListSortRuleSchema,
  SongOptionalFieldsSchema,
  SongSortRuleSchema,
  SongVocalistSelectionSchema,
  SongVoteRatingSchema,
  SortDirectionSchema,
  TagBaseContractSchema,
  TagForApiContractPartialFindResultSchema,
  TagForApiContractSchema,
  TagOptionalFieldsSchema,
  TagReportTypeSchema,
  TagSortRuleSchema,
  TagTargetTypesSchema,
  TopSongsDateFilterTypeSchema,
  UserEventRelationshipTypeSchema,
  UserForApiContractPartialFindResultSchema,
  UserForApiContractSchema,
  UserGroupIdSchema,
  UserInboxTypeSchema,
  UserMessageContractPartialFindResultSchema,
  UserMessageContractSchema,
  UserOptionalFieldsSchema,
  UserReportTypeSchema,
  UserSortRuleSchema,
  VenueForApiContractPartialFindResultSchema,
  VenueOptionalFieldsSchema,
  VenueReportTypeSchema,
  VenueSortRuleSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiActivityEntries: t.procedure
    .input(
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        userId: z.int32().exactOptional(),
        editEvent: EntryEditEventSchema.exactOptional(),
        entryType: EntryTypeSchema.exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        fields: ActivityEntryOptionalFieldsSchema.exactOptional(),
        entryFields: EntryOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortRule: ActivityEntrySortRuleSchema.exactOptional(),
      }),
    )
    .output(ActivityEntryForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbums: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        discTypes: DiscTypeSchema.exactOptional(),
        'tagName[]': z.array(z.string()).exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        childTags: z.boolean().default(false).exactOptional(),
        'artistId[]': z.array(z.int32()).exactOptional(),
        artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
        childVoicebanks: z.boolean().default(false).exactOptional(),
        includeMembers: z.boolean().default(false).exactOptional(),
        barcode: z.string().exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        releaseDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
        releaseDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
        advancedFilters: z.array(AdvancedSearchFilterParamsSchema).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: AlbumSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.boolean().default(false).exactOptional(),
        deleted: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(AlbumForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z.int32().default(15).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNew: t.procedure
    .input(
      z.object({
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(z.array(AlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsTop: t.procedure
    .input(
      z.object({
        'ignoreIds[]': z.array(z.int32()).exactOptional(),
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(z.array(AlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        songFields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(AlbumForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsId: t.procedure
    .input(z.object({ id: z.int32(), notes: z.string().default('').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdComments: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(z.array(CommentForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdComments: t.procedure
    .input(
      z.object({
        id: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdReviews: t.procedure
    .input(z.object({ id: z.int32(), languageCode: z.string().exactOptional() }))
    .output(z.array(AlbumReviewContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdReviews: t.procedure
    .input(
      z.object({
        id: z.int32(),
        albumId: z.int32().exactOptional(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
        languageCode: z.string().nullable().exactOptional(),
        text: z.string().nullable().exactOptional(),
        title: z.string().nullable().exactOptional(),
        user: UserForApiContractSchema.exactOptional(),
      }),
    )
    .output(AlbumReviewContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsIdReviewsReviewId: t.procedure
    .input(z.object({ reviewId: z.int32(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracks: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(SongInAlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracksFields: t.procedure
    .input(
      z.object({
        id: z.int32(),
        'field[]': z.array(z.string()).exactOptional(),
        discNumber: z.int32().exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(z.record(z.string(), z.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdUserCollections: t.procedure
    .input(
      z.object({
        id: z.int32(),
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(AlbumForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtists: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        artistTypes: z.string().exactOptional(),
        allowBaseVoicebanks: z.boolean().default(true).exactOptional(),
        'tagName[]': z.array(z.string()).exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        childTags: z.boolean().default(false).exactOptional(),
        followedByUserId: z.int32().exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        advancedFilters: z.array(AdvancedSearchFilterParamsSchema).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: ArtistSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: ArtistOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(ArtistForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z.int32().default(15).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: ArtistOptionalFieldsSchema.exactOptional(),
        relations: ArtistRelationsFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(ArtistForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsId: t.procedure
    .input(z.object({ id: z.int32(), notes: z.string().default('').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsIdComments: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(z.array(CommentForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsIdComments: t.procedure
    .input(
      z.object({
        id: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        userId: z.int32().exactOptional(),
        entryType: EntryTypeSchema.exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        fields: CommentOptionalFieldsSchema.exactOptional(),
        entryFields: EntryOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortRule: CommentSortRuleSchema.exactOptional(),
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsEntryTypeComments: t.procedure
    .input(z.object({ entryType: EntryTypeSchema, entryId: z.int32().exactOptional() }))
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeComments: t.procedure
    .input(
      z.object({
        entryType: EntryTypeSchema,
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(
      z.object({
        entryType: EntryTypeSchema,
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(z.object({ entryType: EntryTypeSchema, commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsFolders: t.procedure
    .input(z.object({ fields: DiscussionFolderOptionalFieldsSchema.exactOptional() }))
    .output(z.array(DiscussionFolderContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsFolders: t.procedure
    .input(DiscussionFolderContractSchema)
    .output(DiscussionFolderContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsFoldersFolderIdTopics: t.procedure
    .input(
      z.object({
        folderId: z.int32(),
        fields: DiscussionTopicOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(z.array(DiscussionTopicContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsFoldersFolderIdTopics: t.procedure
    .input(
      z.object({
        folderId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        commentCount: z.int32().exactOptional(),
        comments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
        content: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.int32().exactOptional(),
        lastComment: CommentForApiContractSchema.exactOptional(),
        locked: z.boolean().exactOptional(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .output(DiscussionTopicContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopics: t.procedure
    .input(
      z.object({
        folderId: z.int32().exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: DiscussionTopicSortRuleSchema.exactOptional(),
        fields: DiscussionTopicOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(DiscussionTopicContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopicsTopicId: t.procedure
    .input(
      z.object({ topicId: z.int32(), fields: DiscussionTopicOptionalFieldsSchema.exactOptional() }),
    )
    .output(DiscussionTopicContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicId: t.procedure
    .input(
      z.object({
        topicId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        commentCount: z.int32().exactOptional(),
        comments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
        content: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        folderId: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        lastComment: CommentForApiContractSchema.exactOptional(),
        locked: z.boolean().exactOptional(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsTopicsTopicId: t.procedure
    .input(z.object({ topicId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicIdComments: t.procedure
    .input(
      z.object({
        topicId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntries: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        'tagName[]': z.array(z.string()).exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        childTags: z.boolean().default(false).exactOptional(),
        entryTypes: EntryTypesSchema.exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: EntrySortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: EntryOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(EntryForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntriesNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntryTypesEntryTypeSubTypeTag: t.procedure
    .input(
      z.object({
        entryType: EntryTypeSchema,
        subType: z.string(),
        fields: TagOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvsForSongs: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        author: z.string().exactOptional(),
        service: PVServiceSchema.exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(PVForSongContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeries: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(ReleaseEventSeriesForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(ReleaseEventSeriesForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventSeriesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        notes: z.string().default('').exactOptional(),
        hardDelete: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesIdForEdit: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ReleaseEventSeriesForEditForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEvents: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        seriesId: z.int32().default(0).exactOptional(),
        afterDate: z.iso.datetime({ offset: true }).exactOptional(),
        beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
        category: EventCategorySchema.exactOptional(),
        userCollectionId: z.int32().exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        childTags: z.boolean().default(false).exactOptional(),
        'artistId[]': z.array(z.int32()).exactOptional(),
        childVoicebanks: z.boolean().default(false).exactOptional(),
        includeMembers: z.boolean().default(false).exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: EventSortRuleSchema.exactOptional(),
        fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
      }),
    )
    .output(ReleaseEventForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdAlbums: t.procedure
    .input(
      z.object({
        eventId: z.int32(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(AlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdPublishedSongs: t.procedure
    .input(
      z.object({
        eventId: z.int32(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReleaseEventsEventIdReports: t.procedure
    .input(
      z.object({
        eventId: z.int32(),
        reportType: EventReportTypeSchema.exactOptional(),
        notes: z.string().exactOptional(),
        versionNumber: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(ReleaseEventForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        notes: z.string().default('').exactOptional(),
        hardDelete: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourcesCultureCode: t.procedure
    .input(z.object({ cultureCode: z.string(), 'setNames[]': z.array(z.string()).exactOptional() }))
    .output(z.record(z.string(), z.record(z.string(), z.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongLists: t.procedure
    .input(SongListForEditForApiContractSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeatured: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        childTags: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: SongListSortRuleSchema.exactOptional(),
        fields: SongListOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(SongListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeaturedNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        notes: z.string().default('').exactOptional(),
        hardDelete: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdComments: t.procedure
    .input(z.object({ listId: z.int32() }))
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsListIdComments: t.procedure
    .input(
      z.object({
        listId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdSongs: t.procedure
    .input(
      z.object({
        listId: z.int32(),
        query: z.string().default('').exactOptional(),
        songTypes: z.string().exactOptional(),
        pvServices: PVServicesSchema.exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        'artistId[]': z.array(z.int32()).exactOptional(),
        childVoicebanks: z.boolean().default(false).exactOptional(),
        advancedFilters: z.array(AdvancedSearchFilterParamsSchema).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: SongSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(SongInListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongs: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        songTypes: z.string().exactOptional(),
        afterDate: z.iso.datetime({ offset: true }).exactOptional(),
        beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
        'tagName[]': z.array(z.string()).exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        childTags: z.boolean().default(false).exactOptional(),
        unifyTypesAndTags: z.boolean().default(false).exactOptional(),
        'artistId[]': z.array(z.int32()).exactOptional(),
        artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
        childVoicebanks: z.boolean().default(false).exactOptional(),
        includeMembers: z.boolean().default(false).exactOptional(),
        onlyWithPvs: z.boolean().default(false).exactOptional(),
        pvServices: PVServicesSchema.exactOptional(),
        since: z.int32().exactOptional(),
        minScore: z.int32().exactOptional(),
        userCollectionId: z.int32().exactOptional(),
        releaseEventId: z.int32().exactOptional(),
        parentSongId: z.int32().exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        advancedFilters: z.array(AdvancedSearchFilterParamsSchema).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: SongSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        minMilliBpm: z.int32().exactOptional(),
        maxMilliBpm: z.int32().exactOptional(),
        minLength: z.int32().exactOptional(),
        maxLength: z.int32().exactOptional(),
      }),
    )
    .output(SongForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsByPv: t.procedure
    .input(
      z.object({
        pvService: PVServiceSchema.exactOptional(),
        pvId: z.string().exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(SongForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsHighlighted: t.procedure
    .input(
      z.object({
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(z.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsLyricsLyricsId: t.procedure
    .input(z.object({ lyricsId: z.int32() }))
    .output(LyricsForSongContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z.int32().default(15).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsTopRated: t.procedure
    .input(
      z.object({
        durationHours: z.int32().exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        filterBy: TopSongsDateFilterTypeSchema.exactOptional(),
        vocalist: SongVocalistSelectionSchema.exactOptional(),
        maxResults: z.int32().default(25).exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(SongForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsId: t.procedure
    .input(z.object({ id: z.int32(), notes: z.string().default('').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdComments: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(z.array(CommentForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdComments: t.procedure
    .input(
      z.object({
        id: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdDerived: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRatings: t.procedure
    .input(
      z.object({
        id: z.int32(),
        userFields: UserOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(RatedSongForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdRatings: t.procedure
    .input(z.object({ id: z.int32(), rating: SongVoteRatingSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRelated: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(RelatedSongsContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        allowChildren: z.boolean().default(true).exactOptional(),
        categoryName: z.string().default('').exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        sort: TagSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.boolean().default(false).exactOptional(),
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        target: TagTargetTypesSchema.exactOptional(),
      }),
    )
    .output(TagForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(TagBaseContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsByNameName: t.procedure
    .input(
      z.object({
        name: z.string(),
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsCategoryNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        allowAliases: z.boolean().default(true).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTop: t.procedure
    .input(
      z.object({
        categoryName: z.string().exactOptional(),
        entryType: EntryTypeSchema.exactOptional(),
        maxResults: z.int32().default(15).exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(TagBaseContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        notes: z.string().default('').exactOptional(),
        hardDelete: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdChildren: t.procedure
    .input(
      z.object({
        tagId: z.int32(),
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(z.array(TagForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdComments: t.procedure
    .input(z.object({ tagId: z.int32() }))
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdComments: t.procedure
    .input(
      z.object({
        tagId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdReports: t.procedure
    .input(
      z.object({
        tagId: z.int32(),
        reportType: TagReportTypeSchema.exactOptional(),
        notes: z.string().exactOptional(),
        versionNumber: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        groups: UserGroupIdSchema.exactOptional(),
        joinDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
        joinDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: UserSortRuleSchema.exactOptional(),
        includeDisabled: z.boolean().default(false).exactOptional(),
        onlyVerified: z.boolean().default(false).exactOptional(),
        knowsLanguage: z.string().exactOptional(),
        fields: UserOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(UserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrent: t.procedure
    .input(z.object({ fields: UserOptionalFieldsSchema.exactOptional() }))
    .output(UserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentAlbumCollectionStatusesAlbumId: t.procedure
    .input(z.object({ albumId: z.int32() }))
    .output(AlbumForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentAlbumsAlbumId: t.procedure
    .input(
      z.object({
        albumId: z.int32(),
        collectionStatus: PurchaseStatusSchema.exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
        rating: z.int32().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentFollowedArtistsArtistId: t.procedure
    .input(z.object({ artistId: z.int32() }))
    .output(ArtistForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(z.object({ tagId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(z.object({ tagId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentRatedSongsSongId: t.procedure
    .input(z.object({ songId: z.int32() }))
    .output(SongVoteRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentRefreshEntryEdit: t.procedure
    .input(
      z.object({ entryType: EntryTypeSchema.exactOptional(), entryId: z.int32().exactOptional() }),
    )
    .output(EntryEditDataContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentSongTagsSongId: t.procedure
    .input(z.object({ songId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMessagesMessageId: t.procedure
    .input(z.object({ messageId: z.int32() }))
    .output(UserMessageContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        includeDisabled: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersProfileCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        id: z.int32().exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersProfileCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(z.object({ id: z.int32(), fields: UserOptionalFieldsSchema.exactOptional() }))
    .output(UserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbumCollectionStatusesAlbumId: t.procedure
    .input(z.object({ id: z.int32(), albumId: z.int32() }))
    .output(AlbumForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbums: t.procedure
    .input(
      z.object({
        id: z.int32(),
        query: z.string().default('').exactOptional(),
        tagId: z.int32().exactOptional(),
        tag: z.string().exactOptional(),
        artistId: z.int32().exactOptional(),
        purchaseStatuses: PurchaseStatusesSchema.exactOptional(),
        releaseEventId: z.int32().default(0).exactOptional(),
        albumTypes: DiscTypeSchema.exactOptional(),
        advancedFilters: z.array(AdvancedSearchFilterParamsSchema).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: AlbumSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
      }),
    )
    .output(AlbumForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdEvents: t.procedure
    .input(
      z.object({
        id: z.int32(),
        relationshipType: UserEventRelationshipTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(ReleaseEventForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtists: t.procedure
    .input(
      z.object({
        id: z.int32(),
        query: z.string().default('').exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        artistType: ArtistTypeSchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: ArtistSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: ArtistOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(ArtistForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtistsArtistId: t.procedure
    .input(z.object({ id: z.int32(), artistId: z.int32() }))
    .output(ArtistForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdMessages: t.procedure
    .input(
      z.object({
        id: z.int32(),
        inbox: UserInboxTypeSchema.exactOptional(),
        unread: z.boolean().default(false).exactOptional(),
        anotherUserId: z.int32().exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(UserMessageContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdMessages: t.procedure
    .input(
      z.object({
        id: z.int32(),
        body: z.string().nullable().exactOptional(),
        createdFormatted: z.string().nullable().exactOptional(),
        highPriority: z.boolean().exactOptional(),
        inbox: UserInboxTypeSchema.exactOptional(),
        read: z.boolean().exactOptional(),
        receiver: UserForApiContractSchema.exactOptional(),
        sender: UserForApiContractSchema.exactOptional(),
        subject: z.string().nullable().exactOptional(),
      }),
    )
    .output(UserMessageContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdMessages: t.procedure
    .input(z.object({ id: z.int32(), messageId: z.array(z.int32()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdProfileComments: t.procedure
    .input(
      z.object({
        id: z.int32(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdProfileComments: t.procedure
    .input(
      z.object({
        id: z.int32(),
        author: UserForApiContractSchema.exactOptional(),
        authorName: z.string().nullable().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        entry: EntryForApiContractSchema.exactOptional(),
        message: z.string().nullable().exactOptional(),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongs: t.procedure
    .input(
      z.object({
        id: z.int32(),
        query: z.string().default('').exactOptional(),
        tagName: z.string().exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        'artistId[]': z.array(z.int32()).exactOptional(),
        childVoicebanks: z.boolean().default(false).exactOptional(),
        artistGrouping: LogicalGroupingSchema.exactOptional(),
        rating: SongVoteRatingSchema.exactOptional(),
        songListId: z.int32().exactOptional(),
        groupByRating: z.boolean().default(true).exactOptional(),
        pvServices: PVServicesSchema.exactOptional(),
        advancedFilters: z.array(AdvancedSearchFilterParamsSchema).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: RatedSongForUserSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    )
    .output(RatedSongForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongsSongId: t.procedure
    .input(z.object({ id: z.int32(), songId: z.int32() }))
    .output(SongVoteRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdReports: t.procedure
    .input(
      z.object({
        id: z.int32(),
        reason: z.string().nullable().exactOptional(),
        reportType: UserReportTypeSchema.exactOptional(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdSettingsSettingName: t.procedure
    .input(z.object({ id: z.int32(), settingName: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdSongLists: t.procedure
    .input(
      z.object({
        id: z.int32(),
        query: z.string().default('').exactOptional(),
        'tagId[]': z.array(z.int32()).exactOptional(),
        childTags: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        sort: SongListSortRuleSchema.exactOptional(),
        fields: SongListOptionalFieldsSchema.exactOptional(),
      }),
    )
    .output(SongListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVenues: t.procedure
    .input(
      z.object({
        query: z.string().default('').exactOptional(),
        fields: VenueOptionalFieldsSchema.exactOptional(),
        start: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        getTotalCount: z.boolean().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortRule: VenueSortRuleSchema.exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.number().exactOptional(),
        distanceUnit: DistanceUnitSchema.exactOptional(),
      }),
    )
    .output(VenueForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVenuesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        notes: z.string().default('').exactOptional(),
        hardDelete: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVenuesIdReports: t.procedure
    .input(
      z.object({
        id: z.int32(),
        reportType: VenueReportTypeSchema.exactOptional(),
        notes: z.string().exactOptional(),
        versionNumber: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
