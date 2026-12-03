import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        userId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        editEvent: v.optional(EntryEditEventSchema),
        entryType: v.optional(EntryTypeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        fields: v.optional(ActivityEntryOptionalFieldsSchema),
        entryFields: v.optional(EntryOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
        sortRule: v.optional(ActivityEntrySortRuleSchema),
      }),
    )
    .output(ActivityEntryForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbums: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        discTypes: v.optional(DiscTypeSchema),
        'tagName[]': v.optional(v.array(v.string())),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childTags: v.optional(v.boolean(), false),
        'artistId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        artistParticipationStatus: v.optional(ArtistAlbumParticipationStatusSchema),
        childVoicebanks: v.optional(v.boolean(), false),
        includeMembers: v.optional(v.boolean(), false),
        barcode: v.optional(v.string()),
        status: v.optional(EntryStatusSchema),
        releaseDateAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        releaseDateBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        advancedFilters: v.optional(v.array(AdvancedSearchFilterParamsSchema)),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(AlbumSortRuleSchema),
        preferAccurateMatches: v.optional(v.boolean(), false),
        deleted: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(AlbumOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(AlbumForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNew: t.procedure
    .input(
      v.partial(
        v.object({
          languagePreference: ContentLanguagePreferenceSchema,
          fields: AlbumOptionalFieldsSchema,
        }),
      ),
    )
    .output(v.array(AlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsTop: t.procedure
    .input(
      v.partial(
        v.object({
          'ignoreIds[]': v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          languagePreference: ContentLanguagePreferenceSchema,
          fields: AlbumOptionalFieldsSchema,
        }),
      ),
    )
    .output(v.array(AlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(AlbumOptionalFieldsSchema),
        songFields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(AlbumForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.array(CommentForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdReviews: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        languageCode: v.optional(v.string()),
      }),
    )
    .output(v.array(AlbumReviewContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdReviews: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        albumId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        languageCode: v.optional(v.nullable(v.string())),
        text: v.optional(v.nullable(v.string())),
        title: v.optional(v.nullable(v.string())),
        user: v.optional(UserForApiContractSchema),
      }),
    )
    .output(AlbumReviewContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsIdReviewsReviewId: t.procedure
    .input(
      v.object({
        reviewId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracks: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(SongInAlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracksFields: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        'field[]': v.optional(v.array(v.string())),
        discNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(v.record(v.string(), v.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdUserCollections: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        languagePreference: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(AlbumForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtists: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        artistTypes: v.optional(v.string()),
        allowBaseVoicebanks: v.optional(v.boolean(), true),
        'tagName[]': v.optional(v.array(v.string())),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childTags: v.optional(v.boolean(), false),
        followedByUserId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        status: v.optional(EntryStatusSchema),
        advancedFilters: v.optional(v.array(AdvancedSearchFilterParamsSchema)),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(ArtistSortRuleSchema),
        preferAccurateMatches: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(ArtistOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(ArtistForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(ArtistOptionalFieldsSchema),
        relations: v.optional(ArtistRelationsFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(ArtistForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsIdComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.array(CommentForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsIdComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      v.object({
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        userId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        entryType: v.optional(EntryTypeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        fields: v.optional(CommentOptionalFieldsSchema),
        entryFields: v.optional(EntryOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
        sortRule: v.optional(CommentSortRuleSchema),
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsEntryTypeComments: t.procedure
    .input(
      v.object({
        entryType: EntryTypeSchema,
        entryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeComments: t.procedure
    .input(
      v.object({
        entryType: EntryTypeSchema,
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(
      v.object({
        entryType: EntryTypeSchema,
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(
      v.object({
        entryType: EntryTypeSchema,
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsFolders: t.procedure
    .input(v.partial(v.object({ fields: DiscussionFolderOptionalFieldsSchema })))
    .output(v.array(DiscussionFolderContractSchema))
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
      v.object({
        folderId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(DiscussionTopicOptionalFieldsSchema),
      }),
    )
    .output(v.array(DiscussionTopicContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsFoldersFolderIdTopics: t.procedure
    .input(
      v.object({
        folderId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        commentCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        comments: v.optional(v.nullable(v.array(CommentForApiContractSchema))),
        content: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        lastComment: v.optional(CommentForApiContractSchema),
        locked: v.optional(v.boolean()),
        name: v.optional(v.nullable(v.string())),
      }),
    )
    .output(DiscussionTopicContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopics: t.procedure
    .input(
      v.object({
        folderId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(DiscussionTopicSortRuleSchema),
        fields: v.optional(DiscussionTopicOptionalFieldsSchema),
      }),
    )
    .output(DiscussionTopicContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopicsTopicId: t.procedure
    .input(
      v.object({
        topicId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(DiscussionTopicOptionalFieldsSchema),
      }),
    )
    .output(DiscussionTopicContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicId: t.procedure
    .input(
      v.object({
        topicId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        commentCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        comments: v.optional(v.nullable(v.array(CommentForApiContractSchema))),
        content: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        folderId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        lastComment: v.optional(CommentForApiContractSchema),
        locked: v.optional(v.boolean()),
        name: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsTopicsTopicId: t.procedure
    .input(
      v.object({
        topicId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicIdComments: t.procedure
    .input(
      v.object({
        topicId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntries: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        'tagName[]': v.optional(v.array(v.string())),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childTags: v.optional(v.boolean(), false),
        entryTypes: v.optional(EntryTypesSchema),
        status: v.optional(EntryStatusSchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(EntrySortRuleSchema),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(EntryOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(EntryForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntriesNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntryTypesEntryTypeSubTypeTag: t.procedure
    .input(
      v.object({
        entryType: EntryTypeSchema,
        subType: v.string(),
        fields: v.optional(TagOptionalFieldsSchema),
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvsForSongs: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        author: v.optional(v.string()),
        service: v.optional(PVServiceSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(PVForSongContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeries: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        fields: v.optional(ReleaseEventSeriesOptionalFieldsSchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(ReleaseEventSeriesForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(ReleaseEventSeriesOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(ReleaseEventSeriesForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventSeriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
        hardDelete: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesIdForEdit: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ReleaseEventSeriesForEditForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEvents: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
        seriesId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        afterDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        beforeDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        category: v.optional(EventCategorySchema),
        userCollectionId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childTags: v.optional(v.boolean(), false),
        'artistId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childVoicebanks: v.optional(v.boolean(), false),
        includeMembers: v.optional(v.boolean(), false),
        status: v.optional(EntryStatusSchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(EventSortRuleSchema),
        fields: v.optional(ReleaseEventOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
        sortDirection: v.optional(SortDirectionSchema),
      }),
    )
    .output(ReleaseEventForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdAlbums: t.procedure
    .input(
      v.object({
        eventId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(AlbumOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(AlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdPublishedSongs: t.procedure
    .input(
      v.object({
        eventId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReleaseEventsEventIdReports: t.procedure
    .input(
      v.object({
        eventId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        reportType: v.optional(EventReportTypeSchema),
        notes: v.optional(v.string()),
        versionNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(ReleaseEventOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(ReleaseEventForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
        hardDelete: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourcesCultureCode: t.procedure
    .input(v.object({ cultureCode: v.string(), 'setNames[]': v.optional(v.array(v.string())) }))
    .output(v.record(v.string(), v.record(v.string(), v.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongLists: t.procedure
    .input(SongListForEditForApiContractSchema)
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeatured: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childTags: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        featuredCategory: v.optional(SongListFeaturedCategorySchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(SongListSortRuleSchema),
        fields: v.optional(SongListOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(SongListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeaturedNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
        featuredCategory: v.optional(SongListFeaturedCategorySchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
        hardDelete: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdComments: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsListIdComments: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdSongs: t.procedure
    .input(
      v.object({
        listId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        query: v.optional(v.string(), ''),
        songTypes: v.optional(v.string()),
        pvServices: v.optional(PVServicesSchema),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        'artistId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childVoicebanks: v.optional(v.boolean(), false),
        advancedFilters: v.optional(v.array(AdvancedSearchFilterParamsSchema)),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(SongSortRuleSchema),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(SongInListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongs: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        songTypes: v.optional(v.string()),
        afterDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        beforeDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'tagName[]': v.optional(v.array(v.string())),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childTags: v.optional(v.boolean(), false),
        unifyTypesAndTags: v.optional(v.boolean(), false),
        'artistId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        artistParticipationStatus: v.optional(ArtistAlbumParticipationStatusSchema),
        childVoicebanks: v.optional(v.boolean(), false),
        includeMembers: v.optional(v.boolean(), false),
        onlyWithPvs: v.optional(v.boolean(), false),
        pvServices: v.optional(PVServicesSchema),
        since: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minScore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        userCollectionId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        releaseEventId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        parentSongId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        status: v.optional(EntryStatusSchema),
        advancedFilters: v.optional(v.array(AdvancedSearchFilterParamsSchema)),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(SongSortRuleSchema),
        preferAccurateMatches: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
        minMilliBpm: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxMilliBpm: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(SongForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsByPv: t.procedure
    .input(
      v.partial(
        v.object({
          pvService: PVServiceSchema,
          pvId: v.string(),
          fields: SongOptionalFieldsSchema,
          lang: ContentLanguagePreferenceSchema,
        }),
      ),
    )
    .output(SongForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsHighlighted: t.procedure
    .input(
      v.partial(
        v.object({
          languagePreference: ContentLanguagePreferenceSchema,
          fields: SongOptionalFieldsSchema,
        }),
      ),
    )
    .output(v.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsLyricsLyricsId: t.procedure
    .input(
      v.object({
        lyricsId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(LyricsForSongContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsTopRated: t.procedure
    .input(
      v.object({
        durationHours: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        filterBy: v.optional(TopSongsDateFilterTypeSchema),
        vocalist: v.optional(SongVocalistSelectionSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          25,
        ),
        fields: v.optional(SongOptionalFieldsSchema),
        languagePreference: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(SongForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.array(CommentForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdDerived: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRatings: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        userFields: v.optional(UserOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(RatedSongForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdRatings: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        rating: v.optional(SongVoteRatingSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRelated: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(RelatedSongsContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        allowChildren: v.optional(v.boolean(), true),
        categoryName: v.optional(v.string(), ''),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        sort: v.optional(TagSortRuleSchema),
        preferAccurateMatches: v.optional(v.boolean(), false),
        fields: v.optional(TagOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
        target: v.optional(TagTargetTypesSchema),
      }),
    )
    .output(TagForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(TagBaseContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsByNameName: t.procedure
    .input(
      v.object({
        name: v.string(),
        fields: v.optional(TagOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsCategoryNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        allowAliases: v.optional(v.boolean(), true),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTop: t.procedure
    .input(
      v.object({
        categoryName: v.optional(v.string()),
        entryType: v.optional(EntryTypeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(TagBaseContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(TagOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(TagForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
        hardDelete: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdChildren: t.procedure
    .input(
      v.object({
        tagId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(TagOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(v.array(TagForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdComments: t.procedure
    .input(
      v.object({
        tagId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdComments: t.procedure
    .input(
      v.object({
        tagId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdReports: t.procedure
    .input(
      v.object({
        tagId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        reportType: v.optional(TagReportTypeSchema),
        notes: v.optional(v.string()),
        versionNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        groups: v.optional(UserGroupIdSchema),
        joinDateAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        joinDateBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nameMatchMode: v.optional(NameMatchModeSchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(UserSortRuleSchema),
        includeDisabled: v.optional(v.boolean(), false),
        onlyVerified: v.optional(v.boolean(), false),
        knowsLanguage: v.optional(v.string()),
        fields: v.optional(UserOptionalFieldsSchema),
      }),
    )
    .output(UserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrent: t.procedure
    .input(v.partial(v.object({ fields: UserOptionalFieldsSchema })))
    .output(UserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentAlbumCollectionStatusesAlbumId: t.procedure
    .input(
      v.object({
        albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AlbumForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentAlbumsAlbumId: t.procedure
    .input(
      v.object({
        albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        collectionStatus: v.optional(PurchaseStatusSchema),
        mediaType: v.optional(MediaTypeSchema),
        rating: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentFollowedArtistsArtistId: t.procedure
    .input(
      v.object({
        artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ArtistForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(
      v.object({
        tagId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(
      v.object({
        tagId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentRatedSongsSongId: t.procedure
    .input(
      v.object({
        songId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(SongVoteRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentRefreshEntryEdit: t.procedure
    .input(
      v.partial(
        v.object({
          entryType: EntryTypeSchema,
          entryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(EntryEditDataContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentSongTagsSongId: t.procedure
    .input(
      v.object({
        songId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMessagesMessageId: t.procedure
    .input(
      v.object({
        messageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(UserMessageContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        nameMatchMode: v.optional(NameMatchModeSchema),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        includeDisabled: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersProfileCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersProfileCommentsCommentId: t.procedure
    .input(
      v.object({
        commentId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        fields: v.optional(UserOptionalFieldsSchema),
      }),
    )
    .output(UserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbumCollectionStatusesAlbumId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AlbumForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbums: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        query: v.optional(v.string(), ''),
        tagId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tag: v.optional(v.string()),
        artistId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        purchaseStatuses: v.optional(PurchaseStatusesSchema),
        releaseEventId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        albumTypes: v.optional(DiscTypeSchema),
        advancedFilters: v.optional(v.array(AdvancedSearchFilterParamsSchema)),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(AlbumSortRuleSchema),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(AlbumOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
        mediaType: v.optional(MediaTypeSchema),
      }),
    )
    .output(AlbumForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdEvents: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        relationshipType: v.optional(UserEventRelationshipTypeSchema),
      }),
    )
    .output(v.array(ReleaseEventForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtists: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        query: v.optional(v.string(), ''),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        artistType: v.optional(ArtistTypeSchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(ArtistSortRuleSchema),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(ArtistOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(ArtistForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtistsArtistId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ArtistForUserForApiContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdMessages: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        inbox: v.optional(UserInboxTypeSchema),
        unread: v.optional(v.boolean(), false),
        anotherUserId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
      }),
    )
    .output(UserMessageContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdMessages: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.optional(v.nullable(v.string())),
        createdFormatted: v.optional(v.nullable(v.string())),
        highPriority: v.optional(v.boolean()),
        inbox: v.optional(UserInboxTypeSchema),
        read: v.optional(v.boolean()),
        receiver: v.optional(UserForApiContractSchema),
        sender: v.optional(UserForApiContractSchema),
        subject: v.optional(v.nullable(v.string())),
      }),
    )
    .output(UserMessageContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdMessages: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        messageId: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdProfileComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
      }),
    )
    .output(CommentForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdProfileComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        author: v.optional(UserForApiContractSchema),
        authorName: v.optional(v.nullable(v.string())),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        entry: v.optional(EntryForApiContractSchema),
        message: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentForApiContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongs: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        query: v.optional(v.string(), ''),
        tagName: v.optional(v.string()),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        'artistId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childVoicebanks: v.optional(v.boolean(), false),
        artistGrouping: v.optional(LogicalGroupingSchema),
        rating: v.optional(SongVoteRatingSchema),
        songListId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        groupByRating: v.optional(v.boolean(), true),
        pvServices: v.optional(PVServicesSchema),
        advancedFilters: v.optional(v.array(AdvancedSearchFilterParamsSchema)),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(RatedSongForUserSortRuleSchema),
        nameMatchMode: v.optional(NameMatchModeSchema),
        fields: v.optional(SongOptionalFieldsSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
      }),
    )
    .output(RatedSongForUserForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongsSongId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        songId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(SongVoteRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdReports: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        reason: v.optional(v.nullable(v.string())),
        reportType: v.optional(UserReportTypeSchema),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdSettingsSettingName: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        settingName: v.string(),
        body: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdSongLists: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        query: v.optional(v.string(), ''),
        'tagId[]': v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        childTags: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        sort: v.optional(SongListSortRuleSchema),
        fields: v.optional(SongListOptionalFieldsSchema),
      }),
    )
    .output(SongListForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVenues: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), ''),
        fields: v.optional(VenueOptionalFieldsSchema),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        getTotalCount: v.optional(v.boolean(), false),
        nameMatchMode: v.optional(NameMatchModeSchema),
        lang: v.optional(ContentLanguagePreferenceSchema),
        sortRule: v.optional(VenueSortRuleSchema),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(v.number()),
        distanceUnit: v.optional(DistanceUnitSchema),
      }),
    )
    .output(VenueForApiContractPartialFindResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVenuesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        notes: v.optional(v.string(), ''),
        hardDelete: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVenuesIdReports: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        reportType: v.optional(VenueReportTypeSchema),
        notes: v.optional(v.string()),
        versionNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
