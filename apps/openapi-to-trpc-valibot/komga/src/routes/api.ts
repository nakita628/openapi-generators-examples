import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Announcements: t.procedure.output(JsonFeedDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Announcements: t.procedure
    .input(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Authors: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        library_id: v.optional(v.string()),
        collection_id: v.optional(v.string()),
        series_id: v.optional(v.string()),
      }),
    )
    .output(v.array(AuthorDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsNames: t.procedure
    .input(v.object({ search: v.optional(v.string(), '') }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsRoles: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Books: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.array(v.string()),
          media_status: v.array(
            v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED']),
          ),
          read_status: v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          released_after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          tag: v.array(v.string()),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksDuplicates: t.procedure
    .input(
      v.partial(
        v.object({
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksImport: t.procedure.input(BookImportBatchDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksLatest: t.procedure
    .input(
      v.partial(
        v.object({
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksList: t.procedure
    .input(
      v.partial(
        v.object({
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
          condition: SearchConditionBookSchema,
          fullTextSearch: v.string(),
        }),
      ),
    )
    .output(PageBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksMetadata: t.procedure
    .input(
      v.pipe(
        v.record(v.string(), BookMetadataUpdateDtoSchema),
        v.description(
          "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksOndeck: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.array(v.string()),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksThumbnails: t.procedure
    .input(v.partial(v.object({ for_bigger_result_only: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookId: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdAnalyze: t.procedure.input(v.object({ bookId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdFile: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdFile: t.procedure.input(v.object({ bookId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdFile: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifest: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestDivina: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestEpub: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestPdf: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksBookIdMetadata: t.procedure
    .input(
      v.object({
        bookId: v.string(),
        authors: v.optional(v.array(AuthorUpdateDtoSchema)),
        authorsLock: v.optional(v.boolean()),
        isbn: v.optional(v.string()),
        isbnLock: v.optional(v.boolean()),
        links: v.optional(v.array(WebLinkUpdateDtoSchema)),
        linksLock: v.optional(v.boolean()),
        notableEntities: v.optional(v.array(NotableEntityUpdateDtoSchema)),
        notableEntitiesLock: v.optional(v.boolean()),
        number: v.optional(v.string()),
        numberLock: v.optional(v.boolean()),
        numberSort: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        numberSortLock: v.optional(v.boolean()),
        releaseDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        releaseDateLock: v.optional(v.boolean()),
        summary: v.optional(v.string()),
        summaryLock: v.optional(v.boolean()),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tagsLock: v.optional(v.boolean()),
        title: v.optional(v.string()),
        titleLock: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdMetadataRefresh: t.procedure
    .input(v.object({ bookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdNext: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPages: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(v.array(PageDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumber: t.procedure
    .input(
      v.object({
        bookId: v.string(),
        pageNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        convert: v.optional(v.picklist(['jpeg', 'png'])),
        zero_based: v.optional(v.boolean(), false),
        contentNegotiation: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberRaw: t.procedure
    .input(
      v.object({
        bookId: v.string(),
        pageNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberThumbnail: t.procedure
    .input(
      v.object({
        bookId: v.string(),
        pageNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPositions: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(R2PositionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPrevious: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdProgression: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(R2ProgressionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdProgression: t.procedure
    .input(
      v.object({
        bookId: v.string(),
        device: R2DeviceSchema,
        locator: R2LocatorSchema,
        modified: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdReadProgress: t.procedure
    .input(v.object({ bookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksBookIdReadProgress: t.procedure
    .input(
      v.object({
        bookId: v.string(),
        completed: v.optional(v.boolean()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdReadlists: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(v.array(ReadListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdResourceResource: t.procedure
    .input(v.object({ bookId: v.string(), resource: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnail: t.procedure.input(v.object({ bookId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdThumbnails: t.procedure
    .input(v.object({ bookId: v.string() }))
    .output(v.array(ThumbnailBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdThumbnails: t.procedure
    .input(v.object({ bookId: v.string(), selected: v.optional(v.boolean()) }))
    .output(ThumbnailBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ bookId: v.string(), thumbnailId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ bookId: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdThumbnailsThumbnailIdSelected: t.procedure
    .input(v.object({ bookId: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Claim: t.procedure.output(ClaimStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Claim: t.procedure.output(UserDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ClientSettingsGlobal: t.procedure
    .input(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsGlobal: t.procedure
    .input(v.record(v.string(), ClientSettingGlobalUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsGlobalList: t.procedure
    .output(v.record(v.string(), ClientSettingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientSettingsUser: t.procedure
    .input(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsUser: t.procedure
    .input(v.record(v.string(), ClientSettingUserUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsUserList: t.procedure
    .output(v.record(v.string(), ClientSettingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Collections: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.array(v.string()),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(PageCollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Collections: t.procedure
    .input(CollectionCreationDtoSchema)
    .output(CollectionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CollectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.string()),
        ordered: v.optional(v.boolean()),
        seriesIds: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdSeries: t.procedure
    .input(
      v.object({
        id: v.string(),
        library_id: v.optional(v.array(v.string())),
        status: v.optional(v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS']))),
        read_status: v.optional(v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS']))),
        publisher: v.optional(v.array(v.string())),
        language: v.optional(v.array(v.string())),
        genre: v.optional(v.array(v.string())),
        tag: v.optional(v.array(v.string())),
        age_rating: v.optional(v.array(v.string())),
        release_year: v.optional(v.array(v.string())),
        deleted: v.optional(v.boolean()),
        complete: v.optional(v.boolean()),
        unpaged: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
        author: v.optional(v.array(v.string())),
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnail: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CollectionsIdThumbnails: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(ThumbnailSeriesCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsIdThumbnails: t.procedure
    .input(v.object({ id: v.string(), selected: v.optional(v.boolean()) }))
    .output(ThumbnailSeriesCollectionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ id: v.string(), thumbnailId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ id: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CollectionsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(v.object({ id: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Filesystem: t.procedure
    .input(DirectoryRequestDtoSchema)
    .output(DirectoryListingDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsFamilies: t.procedure
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyCss: t.procedure
    .input(v.object({ fontFamily: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyFontFile: t.procedure
    .input(v.object({ fontFamily: v.string(), fontFile: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Genres: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1History: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(PageHistoricalEventDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Languages: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Libraries: t.procedure.output(v.array(LibraryDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Libraries: t.procedure
    .input(LibraryCreationDtoSchema)
    .output(LibraryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LibrariesLibraryId: t.procedure
    .input(v.object({ libraryId: v.string() }))
    .output(LibraryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LibrariesLibraryId: t.procedure
    .input(
      v.object({
        libraryId: v.string(),
        analyzeDimensions: v.optional(v.boolean()),
        convertToCbz: v.optional(v.boolean()),
        emptyTrashAfterScan: v.optional(v.boolean()),
        hashFiles: v.optional(v.boolean()),
        hashKoreader: v.optional(v.boolean()),
        hashPages: v.optional(v.boolean()),
        importBarcodeIsbn: v.optional(v.boolean()),
        importComicInfoBook: v.optional(v.boolean()),
        importComicInfoCollection: v.optional(v.boolean()),
        importComicInfoReadList: v.optional(v.boolean()),
        importComicInfoSeries: v.optional(v.boolean()),
        importComicInfoSeriesAppendVolume: v.optional(v.boolean()),
        importEpubBook: v.optional(v.boolean()),
        importEpubSeries: v.optional(v.boolean()),
        importLocalArtwork: v.optional(v.boolean()),
        importMylarSeries: v.optional(v.boolean()),
        name: v.optional(v.string()),
        oneshotsDirectory: v.optional(v.string()),
        repairExtensions: v.optional(v.boolean()),
        root: v.optional(v.string()),
        scanCbx: v.optional(v.boolean()),
        scanDirectoryExclusions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        scanEpub: v.optional(v.boolean()),
        scanForceModifiedTime: v.optional(v.boolean()),
        scanInterval: v.optional(
          v.picklist(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
        ),
        scanOnStartup: v.optional(v.boolean()),
        scanPdf: v.optional(v.boolean()),
        seriesCover: v.optional(
          v.picklist(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LibrariesLibraryId: t.procedure
    .input(v.object({ libraryId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1LibrariesLibraryId: t.procedure
    .input(
      v.object({
        libraryId: v.string(),
        analyzeDimensions: v.optional(v.boolean()),
        convertToCbz: v.optional(v.boolean()),
        emptyTrashAfterScan: v.optional(v.boolean()),
        hashFiles: v.optional(v.boolean()),
        hashKoreader: v.optional(v.boolean()),
        hashPages: v.optional(v.boolean()),
        importBarcodeIsbn: v.optional(v.boolean()),
        importComicInfoBook: v.optional(v.boolean()),
        importComicInfoCollection: v.optional(v.boolean()),
        importComicInfoReadList: v.optional(v.boolean()),
        importComicInfoSeries: v.optional(v.boolean()),
        importComicInfoSeriesAppendVolume: v.optional(v.boolean()),
        importEpubBook: v.optional(v.boolean()),
        importEpubSeries: v.optional(v.boolean()),
        importLocalArtwork: v.optional(v.boolean()),
        importMylarSeries: v.optional(v.boolean()),
        name: v.optional(v.string()),
        oneshotsDirectory: v.optional(v.string()),
        repairExtensions: v.optional(v.boolean()),
        root: v.optional(v.string()),
        scanCbx: v.optional(v.boolean()),
        scanDirectoryExclusions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        scanEpub: v.optional(v.boolean()),
        scanForceModifiedTime: v.optional(v.boolean()),
        scanInterval: v.optional(
          v.picklist(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY']),
        ),
        scanOnStartup: v.optional(v.boolean()),
        scanPdf: v.optional(v.boolean()),
        seriesCover: v.optional(
          v.picklist(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST']),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdAnalyze: t.procedure
    .input(v.object({ libraryId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdEmptyTrash: t.procedure
    .input(v.object({ libraryId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdMetadataRefresh: t.procedure
    .input(v.object({ libraryId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdScan: t.procedure
    .input(v.object({ libraryId: v.string(), deep: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LoginSetCookie: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Oauth2Providers: t.procedure.output(v.array(OAuth2ClientDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PageHashes: t.procedure
    .input(
      v.partial(
        v.object({
          action: v.array(v.picklist(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(PagePageHashKnownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PageHashes: t.procedure.input(PageHashCreationDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PageHashesUnknown: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(PagePageHashUnknownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesUnknownPageHashThumbnail: t.procedure
    .input(
      v.object({
        pageHash: v.string(),
        resize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHash: t.procedure
    .input(
      v.object({
        pageHash: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.array(v.string())),
      }),
    )
    .output(PagePageHashMatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteAll: t.procedure
    .input(v.object({ pageHash: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteMatch: t.procedure
    .input(
      v.object({
        pageHash: v.string(),
        bookId: v.string(),
        fileName: v.string(),
        fileSize: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        mediaType: v.string(),
        pageNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        url: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHashThumbnail: t.procedure
    .input(v.object({ pageHash: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Publishers: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Readlists: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.array(v.string()),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(PageReadListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Readlists: t.procedure
    .input(ReadListCreationDtoSchema)
    .output(ReadListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReadlistsMatchComicrack: t.procedure
    .output(ReadListRequestMatchDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ReadListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1ReadlistsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        bookIds: v.optional(v.array(v.string())),
        name: v.optional(v.string()),
        ordered: v.optional(v.boolean()),
        summary: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooks: t.procedure
    .input(
      v.object({
        id: v.string(),
        library_id: v.optional(v.array(v.string())),
        read_status: v.optional(v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS']))),
        tag: v.optional(v.array(v.string())),
        media_status: v.optional(
          v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        ),
        deleted: v.optional(v.boolean()),
        unpaged: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
        author: v.optional(v.array(v.string())),
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdNext: t.procedure
    .input(v.object({ id: v.string(), bookId: v.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdPrevious: t.procedure
    .input(v.object({ id: v.string(), bookId: v.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdFile: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TachiyomiReadProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(
      v.object({
        id: v.string(),
        lastBookRead: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnail: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ReadlistsIdThumbnails: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(ThumbnailReadListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReadlistsIdThumbnails: t.procedure
    .input(v.object({ id: v.string(), selected: v.optional(v.boolean()) }))
    .output(ThumbnailReadListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ id: v.string(), thumbnailId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ id: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(v.object({ id: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Releases: t.procedure.output(v.array(ReleaseDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Series: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.array(v.string()),
          collection_id: v.array(v.string()),
          status: v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          read_status: v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          publisher: v.array(v.string()),
          language: v.array(v.string()),
          genre: v.array(v.string()),
          tag: v.array(v.string()),
          age_rating: v.array(v.string()),
          release_year: v.array(v.string()),
          sharing_label: v.array(v.string()),
          deleted: v.boolean(),
          complete: v.boolean(),
          oneshot: v.boolean(),
          unpaged: v.boolean(),
          search_regex: v.string(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
          author: v.array(v.string()),
        }),
      ),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesAlphabeticalGroups: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.array(v.string()),
          collection_id: v.array(v.string()),
          status: v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          read_status: v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
          publisher: v.array(v.string()),
          language: v.array(v.string()),
          genre: v.array(v.string()),
          tag: v.array(v.string()),
          age_rating: v.array(v.string()),
          release_year: v.array(v.string()),
          sharing_label: v.array(v.string()),
          deleted: v.boolean(),
          complete: v.boolean(),
          oneshot: v.boolean(),
          search_regex: v.string(),
          author: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(GroupCountDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesLatest: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.array(v.string()),
          deleted: v.boolean(),
          oneshot: v.boolean(),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesList: t.procedure
    .input(
      v.partial(
        v.object({
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
          sort: v.array(v.string()),
          condition: SearchConditionSeriesSchema,
          fullTextSearch: v.string(),
        }),
      ),
    )
    .output(PageSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesListAlphabeticalGroups: t.procedure
    .input(SeriesSearchSchema)
    .output(v.array(GroupCountDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesNew: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.array(v.string()),
          deleted: v.boolean(),
          oneshot: v.boolean(),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesReleaseDates: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesUpdated: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.array(v.string()),
          deleted: v.boolean(),
          oneshot: v.boolean(),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesId: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdAnalyze: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdBooks: t.procedure
    .input(
      v.object({
        seriesId: v.string(),
        media_status: v.optional(
          v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        ),
        read_status: v.optional(v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS']))),
        tag: v.optional(v.array(v.string())),
        deleted: v.optional(v.boolean()),
        unpaged: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.array(v.string())),
        author: v.optional(v.array(v.string())),
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdCollections: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .output(v.array(CollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdFile: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdFile: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SeriesSeriesIdMetadata: t.procedure
    .input(
      v.object({
        seriesId: v.string(),
        ageRating: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ageRatingLock: v.optional(v.boolean()),
        alternateTitles: v.optional(v.array(AlternateTitleUpdateDtoSchema)),
        alternateTitlesLock: v.optional(v.boolean()),
        genres: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        genresLock: v.optional(v.boolean()),
        language: v.optional(v.string()),
        languageLock: v.optional(v.boolean()),
        links: v.optional(v.array(WebLinkUpdateDtoSchema)),
        linksLock: v.optional(v.boolean()),
        publisher: v.optional(v.string()),
        publisherLock: v.optional(v.boolean()),
        readingDirection: v.optional(
          v.picklist(['LEFT_TO_RIGHT', 'RIGHT_TO_LEFT', 'VERTICAL', 'WEBTOON']),
        ),
        readingDirectionLock: v.optional(v.boolean()),
        sharingLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        sharingLabelsLock: v.optional(v.boolean()),
        status: v.optional(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
        statusLock: v.optional(v.boolean()),
        summary: v.optional(v.string()),
        summaryLock: v.optional(v.boolean()),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tagsLock: v.optional(v.boolean()),
        title: v.optional(v.string()),
        titleLock: v.optional(v.boolean()),
        titleSort: v.optional(v.string()),
        titleSortLock: v.optional(v.boolean()),
        totalBookCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        totalBookCountLock: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdMetadataRefresh: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnail: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .output(v.array(ThumbnailSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(v.object({ seriesId: v.string(), selected: v.optional(v.boolean()) }))
    .output(ThumbnailSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ seriesId: v.string(), thumbnailId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(v.object({ seriesId: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelected: t.procedure
    .input(v.object({ seriesId: v.string(), thumbnailId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Settings: t.procedure.output(SettingsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1Settings: t.procedure.input(SettingsUpdateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SharingLabels: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SyncpointsMe: t.procedure
    .input(v.partial(v.object({ key_id: v.array(v.string()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tags: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsBook: t.procedure
    .input(
      v.partial(
        v.object({
          series_id: v.string(),
          readlist_id: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsSeries: t.procedure
    .input(v.partial(v.object({ library_id: v.string(), collection_id: v.string() })))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tasks: t.procedure
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TransientBooks: t.procedure
    .input(ScanRequestDtoSchema)
    .output(v.array(TransientBookDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TransientBooksIdAnalyze: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransientBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransientBooksIdPagesPageNumber: t.procedure
    .input(
      v.object({
        id: v.string(),
        pageNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgeRatings: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageIntegerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Authors: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          role: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageAuthorDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsNames: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          role: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsRoles: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Genres: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Publishers: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesReleaseYears: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(v.object({ seriesId: v.string() }))
    .output(TachiyomiReadProgressV2DtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(
      v.object({
        seriesId: v.string(),
        lastBookNumberSortRead: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingLabels: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          include: v.picklist(['SERIES', 'BOOK', 'BOTH']),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure.output(v.array(UserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Users: t.procedure
    .input(UserCreationDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersAuthenticationActivity: t.procedure
    .input(
      v.object({
        unpaged: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        sort: v.optional(v.array(v.string())),
      }),
    )
    .output(PageAuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(v.partial(v.object({ 'remember-me': v.boolean() })))
    .output(UserDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeApiKeys: t.procedure.output(v.array(ApiKeyDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2UsersMeApiKeys: t.procedure
    .input(ApiKeyRequestDtoSchema)
    .output(ApiKeyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersMeApiKeysKeyId: t.procedure
    .input(v.object({ keyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeAuthenticationActivity: t.procedure
    .input(
      v.object({
        unpaged: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        size: v.optional(v.pipe(v.number(), v.integer()), 20),
        sort: v.optional(v.array(v.string())),
      }),
    )
    .output(PageAuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersMePassword: t.procedure.input(PasswordUpdateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2UsersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2UsersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ageRestriction: v.optional(AgeRestrictionUpdateDtoSchema),
        labelsAllow: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        labelsExclude: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        sharedLibraries: v.optional(SharedLibrariesUpdateDtoSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdAuthenticationActivityLatest: t.procedure
    .input(v.object({ id: v.string(), apikey_id: v.optional(v.string()) }))
    .output(AuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersIdPassword: t.procedure
    .input(v.object({ id: v.string(), password: v.pipe(v.string(), v.minCodePoints(1)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntities: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          kind: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageResponseNotableEntityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesKinds: t.procedure
    .input(
      v.partial(
        v.object({
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageResponseStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesNames: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          kind: v.string(),
          library_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          collection_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          series_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          readlist_id: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          unpaged: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PageResponseStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
