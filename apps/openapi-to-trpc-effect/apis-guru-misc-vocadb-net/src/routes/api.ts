import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          editEvent: Schema.optionalKey(EntryEditEventSchema),
          entryType: Schema.optionalKey(EntryTypeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(ActivityEntryOptionalFieldsSchema),
          entryFields: Schema.optionalKey(EntryOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
          sortRule: Schema.optionalKey(ActivityEntrySortRuleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityEntryForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbums: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          discTypes: Schema.optionalKey(DiscTypeSchema),
          'tagName[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'artistId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          artistParticipationStatus: Schema.optionalKey(ArtistAlbumParticipationStatusSchema),
          childVoicebanks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeMembers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          barcode: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(EntryStatusSchema),
          releaseDateAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          releaseDateBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          advancedFilters: Schema.optionalKey(Schema.Array(AdvancedSearchFilterParamsSchema)),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(AlbumSortRuleSchema),
          preferAccurateMatches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
          fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ignoreIds[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
          fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
          songFields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          languageCode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumReviewContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlbumsIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          languageCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
          text: Schema.optionalKey(Schema.NullOr(Schema.String)),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          user: Schema.optionalKey(UserForApiContractSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumReviewContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlbumsIdReviewsReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reviewId: Schema.Number.check(Schema.isInt32()), id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SongInAlbumForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdTracksFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          'field[]': Schema.optionalKey(Schema.Array(Schema.String)),
          discNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.String))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlbumsIdUserCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumForUserForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          artistTypes: Schema.optionalKey(Schema.String),
          allowBaseVoicebanks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          'tagName[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          followedByUserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.optionalKey(EntryStatusSchema),
          advancedFilters: Schema.optionalKey(Schema.Array(AdvancedSearchFilterParamsSchema)),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(ArtistSortRuleSchema),
          preferAccurateMatches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(ArtistOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtistForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(ArtistOptionalFieldsSchema),
          relations: Schema.optionalKey(ArtistRelationsFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtistForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiArtistsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArtistsIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArtistsIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          entryType: Schema.optionalKey(EntryTypeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(CommentOptionalFieldsSchema),
          entryFields: Schema.optionalKey(EntryOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
          sortRule: Schema.optionalKey(CommentSortRuleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsEntryTypeComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entryType: EntryTypeSchema,
          entryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entryType: EntryTypeSchema,
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entryType: EntryTypeSchema,
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsEntryTypeCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entryType: EntryTypeSchema,
          commentId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(DiscussionFolderOptionalFieldsSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DiscussionFolderContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsFolders: t.procedure
    .input(Schema.toStandardSchemaV1(DiscussionFolderContractSchema))
    .output(Schema.toStandardSchemaV1(DiscussionFolderContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsFoldersFolderIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(DiscussionTopicOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DiscussionTopicContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsFoldersFolderIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          commentCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          comments: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentForApiContractSchema))),
          content: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lastComment: Schema.optionalKey(CommentForApiContractSchema),
          locked: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiscussionTopicContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(DiscussionTopicSortRuleSchema),
          fields: Schema.optionalKey(DiscussionTopicOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiscussionTopicContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDiscussionsTopicsTopicId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(DiscussionTopicOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiscussionTopicContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          commentCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          comments: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentForApiContractSchema))),
          content: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          folderId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lastComment: Schema.optionalKey(CommentForApiContractSchema),
          locked: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDiscussionsTopicsTopicId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDiscussionsTopicsTopicIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          'tagName[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          entryTypes: Schema.optionalKey(EntryTypesSchema),
          status: Schema.optionalKey(EntryStatusSchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(EntrySortRuleSchema),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(EntryOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntryForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntriesNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntryTypesEntryTypeSubTypeTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entryType: EntryTypeSchema,
          subType: Schema.String,
          fields: Schema.optionalKey(TagOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvsForSongs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          service: Schema.optionalKey(PVServiceSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PVForSongContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          fields: Schema.optionalKey(ReleaseEventSeriesOptionalFieldsSchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseEventSeriesForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(ReleaseEventSeriesOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseEventSeriesForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          hardDelete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventSeriesIdForEdit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ReleaseEventSeriesForEditForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          seriesId: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          afterDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          beforeDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(EventCategorySchema),
          userCollectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'artistId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childVoicebanks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeMembers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          status: Schema.optionalKey(EntryStatusSchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(EventSortRuleSchema),
          fields: Schema.optionalKey(ReleaseEventOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
          sortDirection: Schema.optionalKey(SortDirectionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseEventForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdAlbums: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsEventIdPublishedSongs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReleaseEventsEventIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Number.check(Schema.isInt32()),
          reportType: Schema.optionalKey(EventReportTypeSchema),
          notes: Schema.optionalKey(Schema.String),
          versionNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReleaseEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(ReleaseEventOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseEventForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReleaseEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          hardDelete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourcesCultureCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cultureCode: Schema.String,
          'setNames[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongLists: t.procedure
    .input(Schema.toStandardSchemaV1(SongListForEditForApiContractSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeatured: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(SongListSortRuleSchema),
          fields: Schema.optionalKey(SongListOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SongListForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsFeaturedNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          featuredCategory: Schema.optionalKey(SongListFeaturedCategorySchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          hardDelete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ listId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongListsListIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongListsListIdSongs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.Number.check(Schema.isInt32()),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          songTypes: Schema.optionalKey(Schema.String),
          pvServices: Schema.optionalKey(PVServicesSchema),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          'artistId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childVoicebanks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          advancedFilters: Schema.optionalKey(Schema.Array(AdvancedSearchFilterParamsSchema)),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(SongSortRuleSchema),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SongInListForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          songTypes: Schema.optionalKey(Schema.String),
          afterDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          beforeDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'tagName[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          unifyTypesAndTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'artistId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          artistParticipationStatus: Schema.optionalKey(ArtistAlbumParticipationStatusSchema),
          childVoicebanks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeMembers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          onlyWithPvs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pvServices: Schema.optionalKey(PVServicesSchema),
          since: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userCollectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          releaseEventId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          parentSongId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.optionalKey(EntryStatusSchema),
          advancedFilters: Schema.optionalKey(Schema.Array(AdvancedSearchFilterParamsSchema)),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(SongSortRuleSchema),
          preferAccurateMatches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
          minMilliBpm: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxMilliBpm: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SongForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsByPv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pvService: Schema.optionalKey(PVServiceSchema),
          pvId: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsHighlighted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsLyricsLyricsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ lyricsId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(LyricsForSongContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsTopRated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          durationHours: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filterBy: Schema.optionalKey(TopSongsDateFilterTypeSchema),
          vocalist: Schema.optionalKey(SongVocalistSelectionSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          languagePreference: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SongForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSongsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdDerived: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SongForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          userFields: Schema.optionalKey(UserOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RatedSongForUserForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSongsIdRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          rating: Schema.optionalKey(SongVoteRatingSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSongsIdRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelatedSongsContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          allowChildren: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          categoryName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          sort: Schema.optionalKey(TagSortRuleSchema),
          preferAccurateMatches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fields: Schema.optionalKey(TagOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
          target: Schema.optionalKey(TagTargetTypesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TagBaseContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsByNameName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          fields: Schema.optionalKey(TagOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsCategoryNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          allowAliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryName: Schema.optionalKey(Schema.String),
          entryType: Schema.optionalKey(EntryTypeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagBaseContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(TagOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          hardDelete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(TagOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsTagIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tagId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsTagIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.Number.check(Schema.isInt32()),
          reportType: Schema.optionalKey(TagReportTypeSchema),
          notes: Schema.optionalKey(Schema.String),
          versionNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          groups: Schema.optionalKey(UserGroupIdSchema),
          joinDateAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          joinDateBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(UserSortRuleSchema),
          includeDisabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          onlyVerified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          knowsLanguage: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(UserOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(UserOptionalFieldsSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentAlbumCollectionStatusesAlbumId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ albumId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(AlbumForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentAlbumsAlbumId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          albumId: Schema.Number.check(Schema.isInt32()),
          collectionStatus: Schema.optionalKey(PurchaseStatusSchema),
          mediaType: Schema.optionalKey(MediaTypeSchema),
          rating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentFollowedArtistsArtistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ artistId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ArtistForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tagId: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersCurrentFollowedTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tagId: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersCurrentRatedSongsSongId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ songId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SongVoteRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentRefreshEntryEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entryType: Schema.optionalKey(EntryTypeSchema),
          entryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntryEditDataContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersCurrentSongTagsSongId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ songId: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ messageId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserMessageContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          includeDisabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersProfileCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersProfileCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          fields: Schema.optionalKey(UserOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbumCollectionStatusesAlbumId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          albumId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdAlbums: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          tagId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tag: Schema.optionalKey(Schema.String),
          artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          purchaseStatuses: Schema.optionalKey(PurchaseStatusesSchema),
          releaseEventId: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          albumTypes: Schema.optionalKey(DiscTypeSchema),
          advancedFilters: Schema.optionalKey(Schema.Array(AdvancedSearchFilterParamsSchema)),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(AlbumSortRuleSchema),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(AlbumOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
          mediaType: Schema.optionalKey(MediaTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumForUserForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          relationshipType: Schema.optionalKey(UserEventRelationshipTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseEventForApiContractSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          artistType: Schema.optionalKey(ArtistTypeSchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(ArtistSortRuleSchema),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(ArtistOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtistForUserForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdFollowedArtistsArtistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          artistId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtistForUserForApiContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          inbox: Schema.optionalKey(UserInboxTypeSchema),
          unread: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          anotherUserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserMessageContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          body: Schema.optionalKey(Schema.NullOr(Schema.String)),
          createdFormatted: Schema.optionalKey(Schema.NullOr(Schema.String)),
          highPriority: Schema.optionalKey(Schema.Boolean),
          inbox: Schema.optionalKey(UserInboxTypeSchema),
          read: Schema.optionalKey(Schema.Boolean),
          receiver: Schema.optionalKey(UserForApiContractSchema),
          sender: Schema.optionalKey(UserForApiContractSchema),
          subject: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserMessageContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          messageId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdProfileComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdProfileComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          author: Schema.optionalKey(UserForApiContractSchema),
          authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          entry: Schema.optionalKey(EntryForApiContractSchema),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentForApiContractSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          tagName: Schema.optionalKey(Schema.String),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          'artistId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childVoicebanks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          artistGrouping: Schema.optionalKey(LogicalGroupingSchema),
          rating: Schema.optionalKey(SongVoteRatingSchema),
          songListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          groupByRating: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pvServices: Schema.optionalKey(PVServicesSchema),
          advancedFilters: Schema.optionalKey(Schema.Array(AdvancedSearchFilterParamsSchema)),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(RatedSongForUserSortRuleSchema),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          fields: Schema.optionalKey(SongOptionalFieldsSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RatedSongForUserForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdRatedSongsSongId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          songId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SongVoteRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reportType: Schema.optionalKey(UserReportTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersIdSettingsSettingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          settingName: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersIdSongLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          'tagId[]': Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          childTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.optionalKey(SongListSortRuleSchema),
          fields: Schema.optionalKey(SongListOptionalFieldsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SongListForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVenues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          fields: Schema.optionalKey(VenueOptionalFieldsSchema),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          getTotalCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          nameMatchMode: Schema.optionalKey(NameMatchModeSchema),
          lang: Schema.optionalKey(ContentLanguagePreferenceSchema),
          sortRule: Schema.optionalKey(VenueSortRuleSchema),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(Schema.Number),
          distanceUnit: Schema.optionalKey(DistanceUnitSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VenueForApiContractPartialFindResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVenuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          hardDelete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVenuesIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          reportType: Schema.optionalKey(VenueReportTypeSchema),
          notes: Schema.optionalKey(Schema.String),
          versionNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
