import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AgeRestrictionUpdateDtoSchema,
  AlternateTitleUpdateDtoSchema,
  ApiKeyDtoSchema,
  ApiKeyRequestDtoSchema,
  AuthenticationActivityDtoSchema,
  AuthorDtoSchema,
  AuthorUpdateDtoSchema,
  BookDtoSchema,
  BookImportBatchDtoSchema,
  BookMetadataUpdateDtoSchema,
  ClaimStatusSchema,
  ClientSettingDtoSchema,
  ClientSettingGlobalUpdateDtoSchema,
  ClientSettingUserUpdateDtoSchema,
  CollectionCreationDtoSchema,
  CollectionDtoSchema,
  DirectoryListingDtoSchema,
  DirectoryRequestDtoSchema,
  GroupCountDtoSchema,
  JsonFeedDtoSchema,
  LibraryCreationDtoSchema,
  LibraryDtoSchema,
  NotableEntityUpdateDtoSchema,
  OAuth2ClientDtoSchema,
  PageAuthenticationActivityDtoSchema,
  PageAuthorDtoSchema,
  PageBookDtoSchema,
  PageCollectionDtoSchema,
  PageDtoSchema,
  PageHashCreationDtoSchema,
  PageHistoricalEventDtoSchema,
  PageIntegerSchema,
  PagePageHashKnownDtoSchema,
  PagePageHashMatchDtoSchema,
  PagePageHashUnknownDtoSchema,
  PageReadListDtoSchema,
  PageResponseNotableEntityDtoSchema,
  PageResponseStringSchema,
  PageSeriesDtoSchema,
  PageStringSchema,
  PasswordUpdateDtoSchema,
  R2DeviceSchema,
  R2LocatorSchema,
  R2PositionsSchema,
  R2ProgressionSchema,
  ReadListCreationDtoSchema,
  ReadListDtoSchema,
  ReadListRequestMatchDtoSchema,
  ReleaseDtoSchema,
  ScanRequestDtoSchema,
  SearchConditionBookSchema,
  SearchConditionSeriesSchema,
  SeriesDtoSchema,
  SeriesSearchSchema,
  SettingsDtoSchema,
  SettingsUpdateDtoSchema,
  SharedLibrariesUpdateDtoSchema,
  StreamingResponseBodySchema,
  TachiyomiReadProgressDtoSchema,
  TachiyomiReadProgressV2DtoSchema,
  ThumbnailBookDtoSchema,
  ThumbnailReadListDtoSchema,
  ThumbnailSeriesCollectionDtoSchema,
  ThumbnailSeriesDtoSchema,
  TransientBookDtoSchema,
  UserCreationDtoSchema,
  UserDtoSchema,
  WPPublicationDtoSchema,
  WebLinkUpdateDtoSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLogout: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AgeRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Announcements: t.procedure
    .output(Schema.toStandardSchemaV1(JsonFeedDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1Announcements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Authors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          library_id: Schema.optionalKey(Schema.String),
          collection_id: Schema.optionalKey(Schema.String),
          series_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuthorDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsRoles: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Books: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          media_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
          read_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          released_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksDuplicates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksImport: t.procedure
    .input(Schema.toStandardSchemaV1(BookImportBatchDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          condition: Schema.optionalKey(SearchConditionBookSchema),
          fullTextSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBookDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, BookMetadataUpdateDtoSchema).annotate({
          description:
            "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksOndeck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ for_bigger_result_only: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdAnalyze: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StreamingResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StreamingResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WPPublicationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestDivina: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WPPublicationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestEpub: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WPPublicationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestPdf: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WPPublicationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksBookIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.String,
          authors: Schema.optionalKey(Schema.Array(AuthorUpdateDtoSchema)),
          authorsLock: Schema.optionalKey(Schema.Boolean),
          isbn: Schema.optionalKey(Schema.String),
          isbnLock: Schema.optionalKey(Schema.Boolean),
          links: Schema.optionalKey(Schema.Array(WebLinkUpdateDtoSchema)),
          linksLock: Schema.optionalKey(Schema.Boolean),
          notableEntities: Schema.optionalKey(Schema.Array(NotableEntityUpdateDtoSchema)),
          notableEntitiesLock: Schema.optionalKey(Schema.Boolean),
          number: Schema.optionalKey(Schema.String),
          numberLock: Schema.optionalKey(Schema.Boolean),
          numberSort: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          numberSortLock: Schema.optionalKey(Schema.Boolean),
          releaseDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          releaseDateLock: Schema.optionalKey(Schema.Boolean),
          summary: Schema.optionalKey(Schema.String),
          summaryLock: Schema.optionalKey(Schema.Boolean),
          tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          tagsLock: Schema.optionalKey(Schema.Boolean),
          title: Schema.optionalKey(Schema.String),
          titleLock: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdMetadataRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdNext: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PageDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()),
          convert: Schema.optionalKey(Schema.Literals(['jpeg', 'png'])),
          zero_based: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          contentNegotiation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberRaw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookId: Schema.String, pageNumber: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookId: Schema.String, pageNumber: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPositions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(R2PositionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPrevious: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdProgression: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(R2ProgressionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdProgression: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.String,
          device: R2DeviceSchema,
          locator: R2LocatorSchema,
          modified: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdReadProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksBookIdReadProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.String,
          completed: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdReadlists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadListDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdResourceResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, resource: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ThumbnailBookDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookId: Schema.String, selected: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThumbnailBookDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookId: Schema.String, thumbnailId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookId: Schema.String, thumbnailId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdThumbnailsThumbnailIdSelected: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookId: Schema.String, thumbnailId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Claim: t.procedure.output(Schema.toStandardSchemaV1(ClaimStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Claim: t.procedure.output(Schema.toStandardSchemaV1(UserDtoSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ClientSettingsGlobal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsGlobal: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingGlobalUpdateDtoSchema)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsGlobalList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientSettingsUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingUserUpdateDtoSchema)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsUserList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, ClientSettingDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Collections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Collections: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionCreationDtoSchema))
    .output(Schema.toStandardSchemaV1(CollectionDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1CollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          ordered: Schema.optionalKey(Schema.Boolean),
          seriesIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
          read_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          publisher: Schema.optionalKey(Schema.Array(Schema.String)),
          language: Schema.optionalKey(Schema.Array(Schema.String)),
          genre: Schema.optionalKey(Schema.Array(Schema.String)),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
          age_rating: Schema.optionalKey(Schema.Array(Schema.String)),
          release_year: Schema.optionalKey(Schema.Array(Schema.String)),
          deleted: Schema.optionalKey(Schema.Boolean),
          complete: Schema.optionalKey(Schema.Boolean),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          author: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ThumbnailSeriesCollectionDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsIdThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, selected: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThumbnailSeriesCollectionDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, thumbnailId: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, thumbnailId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CollectionsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, thumbnailId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Filesystem: t.procedure
    .input(Schema.toStandardSchemaV1(DirectoryRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(DirectoryListingDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsFamilies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyCss: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fontFamily: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyFontFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fontFamily: Schema.String, fontFile: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Genres: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1History: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageHistoricalEventDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Languages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Libraries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LibraryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Libraries: t.procedure
    .input(Schema.toStandardSchemaV1(LibraryCreationDtoSchema))
    .output(Schema.toStandardSchemaV1(LibraryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LibrariesLibraryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LibraryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LibrariesLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.String,
          analyzeDimensions: Schema.optionalKey(Schema.Boolean),
          convertToCbz: Schema.optionalKey(Schema.Boolean),
          emptyTrashAfterScan: Schema.optionalKey(Schema.Boolean),
          hashFiles: Schema.optionalKey(Schema.Boolean),
          hashKoreader: Schema.optionalKey(Schema.Boolean),
          hashPages: Schema.optionalKey(Schema.Boolean),
          importBarcodeIsbn: Schema.optionalKey(Schema.Boolean),
          importComicInfoBook: Schema.optionalKey(Schema.Boolean),
          importComicInfoCollection: Schema.optionalKey(Schema.Boolean),
          importComicInfoReadList: Schema.optionalKey(Schema.Boolean),
          importComicInfoSeries: Schema.optionalKey(Schema.Boolean),
          importComicInfoSeriesAppendVolume: Schema.optionalKey(Schema.Boolean),
          importEpubBook: Schema.optionalKey(Schema.Boolean),
          importEpubSeries: Schema.optionalKey(Schema.Boolean),
          importLocalArtwork: Schema.optionalKey(Schema.Boolean),
          importMylarSeries: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          oneshotsDirectory: Schema.optionalKey(Schema.String),
          repairExtensions: Schema.optionalKey(Schema.Boolean),
          root: Schema.optionalKey(Schema.String),
          scanCbx: Schema.optionalKey(Schema.Boolean),
          scanDirectoryExclusions: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
          scanEpub: Schema.optionalKey(Schema.Boolean),
          scanForceModifiedTime: Schema.optionalKey(Schema.Boolean),
          scanInterval: Schema.optionalKey(
            Schema.Literals(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
          ),
          scanOnStartup: Schema.optionalKey(Schema.Boolean),
          scanPdf: Schema.optionalKey(Schema.Boolean),
          seriesCover: Schema.optionalKey(
            Schema.Literals(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LibrariesLibraryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1LibrariesLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.String,
          analyzeDimensions: Schema.optionalKey(Schema.Boolean),
          convertToCbz: Schema.optionalKey(Schema.Boolean),
          emptyTrashAfterScan: Schema.optionalKey(Schema.Boolean),
          hashFiles: Schema.optionalKey(Schema.Boolean),
          hashKoreader: Schema.optionalKey(Schema.Boolean),
          hashPages: Schema.optionalKey(Schema.Boolean),
          importBarcodeIsbn: Schema.optionalKey(Schema.Boolean),
          importComicInfoBook: Schema.optionalKey(Schema.Boolean),
          importComicInfoCollection: Schema.optionalKey(Schema.Boolean),
          importComicInfoReadList: Schema.optionalKey(Schema.Boolean),
          importComicInfoSeries: Schema.optionalKey(Schema.Boolean),
          importComicInfoSeriesAppendVolume: Schema.optionalKey(Schema.Boolean),
          importEpubBook: Schema.optionalKey(Schema.Boolean),
          importEpubSeries: Schema.optionalKey(Schema.Boolean),
          importLocalArtwork: Schema.optionalKey(Schema.Boolean),
          importMylarSeries: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          oneshotsDirectory: Schema.optionalKey(Schema.String),
          repairExtensions: Schema.optionalKey(Schema.Boolean),
          root: Schema.optionalKey(Schema.String),
          scanCbx: Schema.optionalKey(Schema.Boolean),
          scanDirectoryExclusions: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
          scanEpub: Schema.optionalKey(Schema.Boolean),
          scanForceModifiedTime: Schema.optionalKey(Schema.Boolean),
          scanInterval: Schema.optionalKey(
            Schema.Literals(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
          ),
          scanOnStartup: Schema.optionalKey(Schema.Boolean),
          scanPdf: Schema.optionalKey(Schema.Boolean),
          seriesCover: Schema.optionalKey(
            Schema.Literals(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdAnalyze: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdEmptyTrash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdMetadataRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ libraryId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdScan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.String, deep: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LoginSetCookie: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Oauth2Providers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OAuth2ClientDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Array(Schema.Literals(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagePageHashKnownDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PageHashes: t.procedure
    .input(Schema.toStandardSchemaV1(PageHashCreationDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesUnknown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagePageHashUnknownDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesUnknownPageHashThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageHash: Schema.String,
          resize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageHash: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagePageHashMatchDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pageHash: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageHash: Schema.String,
          bookId: Schema.String,
          fileName: Schema.String,
          fileSize: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          mediaType: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()),
          url: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHashThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pageHash: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Publishers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Readlists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageReadListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Readlists: t.procedure
    .input(Schema.toStandardSchemaV1(ReadListCreationDtoSchema))
    .output(Schema.toStandardSchemaV1(ReadListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReadlistsMatchComicrack: t.procedure
    .output(Schema.toStandardSchemaV1(ReadListRequestMatchDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReadListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ReadlistsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bookIds: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          ordered: Schema.optionalKey(Schema.Boolean),
          summary: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          read_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
          media_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
          deleted: Schema.optionalKey(Schema.Boolean),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          author: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdNext: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdPrevious: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(StreamingResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TachiyomiReadProgressDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, lastBookRead: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ThumbnailReadListDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReadlistsIdThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, selected: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThumbnailReadListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, thumbnailId: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, thumbnailId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, thumbnailId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Releases: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Series: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
          read_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          publisher: Schema.optionalKey(Schema.Array(Schema.String)),
          language: Schema.optionalKey(Schema.Array(Schema.String)),
          genre: Schema.optionalKey(Schema.Array(Schema.String)),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
          age_rating: Schema.optionalKey(Schema.Array(Schema.String)),
          release_year: Schema.optionalKey(Schema.Array(Schema.String)),
          sharing_label: Schema.optionalKey(Schema.Array(Schema.String)),
          deleted: Schema.optionalKey(Schema.Boolean),
          complete: Schema.optionalKey(Schema.Boolean),
          oneshot: Schema.optionalKey(Schema.Boolean),
          unpaged: Schema.optionalKey(Schema.Boolean),
          search_regex: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          author: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesAlphabeticalGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          ),
          read_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          publisher: Schema.optionalKey(Schema.Array(Schema.String)),
          language: Schema.optionalKey(Schema.Array(Schema.String)),
          genre: Schema.optionalKey(Schema.Array(Schema.String)),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
          age_rating: Schema.optionalKey(Schema.Array(Schema.String)),
          release_year: Schema.optionalKey(Schema.Array(Schema.String)),
          sharing_label: Schema.optionalKey(Schema.Array(Schema.String)),
          deleted: Schema.optionalKey(Schema.Boolean),
          complete: Schema.optionalKey(Schema.Boolean),
          oneshot: Schema.optionalKey(Schema.Boolean),
          search_regex: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupCountDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          deleted: Schema.optionalKey(Schema.Boolean),
          oneshot: Schema.optionalKey(Schema.Boolean),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          condition: Schema.optionalKey(SearchConditionSeriesSchema),
          fullTextSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesListAlphabeticalGroups: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesSearchSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupCountDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          deleted: Schema.optionalKey(Schema.Boolean),
          oneshot: Schema.optionalKey(Schema.Boolean),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesReleaseDates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String)),
          deleted: Schema.optionalKey(Schema.Boolean),
          oneshot: Schema.optionalKey(Schema.Boolean),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdAnalyze: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdBooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String,
          media_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          ),
          read_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['UNREAD', 'READ', 'IN_PROGRESS'])),
          ),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
          deleted: Schema.optionalKey(Schema.Boolean),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          author: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdCollections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CollectionDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StreamingResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SeriesSeriesIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String,
          ageRating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ageRatingLock: Schema.optionalKey(Schema.Boolean),
          alternateTitles: Schema.optionalKey(Schema.Array(AlternateTitleUpdateDtoSchema)),
          alternateTitlesLock: Schema.optionalKey(Schema.Boolean),
          genres: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          genresLock: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.String),
          languageLock: Schema.optionalKey(Schema.Boolean),
          links: Schema.optionalKey(Schema.Array(WebLinkUpdateDtoSchema)),
          linksLock: Schema.optionalKey(Schema.Boolean),
          publisher: Schema.optionalKey(Schema.String),
          publisherLock: Schema.optionalKey(Schema.Boolean),
          readingDirection: Schema.optionalKey(
            Schema.Literals(['LEFT_TO_RIGHT', 'RIGHT_TO_LEFT', 'VERTICAL', 'WEBTOON']),
          ),
          readingDirectionLock: Schema.optionalKey(Schema.Boolean),
          sharingLabels: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          sharingLabelsLock: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.Literals(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          statusLock: Schema.optionalKey(Schema.Boolean),
          summary: Schema.optionalKey(Schema.String),
          summaryLock: Schema.optionalKey(Schema.Boolean),
          tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          tagsLock: Schema.optionalKey(Schema.Boolean),
          title: Schema.optionalKey(Schema.String),
          titleLock: Schema.optionalKey(Schema.Boolean),
          titleSort: Schema.optionalKey(Schema.String),
          titleSortLock: Schema.optionalKey(Schema.Boolean),
          totalBookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          totalBookCountLock: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdMetadataRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ThumbnailSeriesDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.String, selected: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThumbnailSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.String, thumbnailId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.String, thumbnailId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelected: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.String, thumbnailId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Settings: t.procedure.output(Schema.toStandardSchemaV1(SettingsDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1Settings: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SharingLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SyncpointsMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key_id: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsBook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.optionalKey(Schema.String),
          readlist_id: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.String),
          collection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tasks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TransientBooks: t.procedure
    .input(Schema.toStandardSchemaV1(ScanRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(TransientBookDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TransientBooksIdAnalyze: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransientBookDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransientBooksIdPagesPageNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, pageNumber: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgeRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageIntegerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Authors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          series_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          readlist_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageAuthorDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          series_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          readlist_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          series_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          readlist_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Genres: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Publishers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesReleaseYears: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TachiyomiReadProgressV2DtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String,
          lastBookNumberSortRead: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          series_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          readlist_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          include: Schema.optionalKey(Schema.Literals(['SERIES', 'BOOK', 'BOTH'])),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Users: t.procedure
    .input(Schema.toStandardSchemaV1(UserCreationDtoSchema))
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersAuthenticationActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageAuthenticationActivityDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'remember-me': Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeApiKeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApiKeyDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersMeApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(ApiKeyRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(ApiKeyDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersMeApiKeysKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeAuthenticationActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageAuthenticationActivityDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersMePassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ageRestriction: Schema.optionalKey(AgeRestrictionUpdateDtoSchema),
          labelsAllow: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          labelsExclude: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          roles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          sharedLibraries: Schema.optionalKey(SharedLibrariesUpdateDtoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdAuthenticationActivityLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, apikey_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticationActivityDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersIdPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          series_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          readlist_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageResponseNotableEntityDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesKinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          series_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          readlist_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageResponseStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
          library_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          collection_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          series_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          readlist_id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          unpaged: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageResponseStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
