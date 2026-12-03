import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Announcements: t.procedure.output(JsonFeedDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Announcements: t.procedure
    .input(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Authors: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        library_id: z.string().exactOptional(),
        collection_id: z.string().exactOptional(),
        series_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(AuthorDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsNames: t.procedure
    .input(z.object({ search: z.string().default('').exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorsRoles: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Books: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z.array(z.string()).exactOptional(),
        media_status: z
          .array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED']))
          .exactOptional(),
        read_status: z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])).exactOptional(),
        released_after: z.iso.date().exactOptional(),
        tag: z.array(z.string()).exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksDuplicates: t.procedure
    .input(
      z.object({
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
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
      z.object({
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksList: t.procedure
    .input(
      z.object({
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        condition: SearchConditionBookSchema.exactOptional(),
        fullTextSearch: z.string().exactOptional(),
      }),
    )
    .output(PageBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksMetadata: t.procedure
    .input(
      z
        .record(z.string(), BookMetadataUpdateDtoSchema)
        .meta({
          description:
            "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksOndeck: t.procedure
    .input(
      z.object({
        library_id: z.array(z.string()).exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksThumbnails: t.procedure
    .input(z.object({ for_bigger_result_only: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookId: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdAnalyze: t.procedure.input(z.object({ bookId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdFile: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdFile: t.procedure.input(z.object({ bookId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdFile: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifest: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestDivina: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestEpub: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdManifestPdf: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(WPPublicationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksBookIdMetadata: t.procedure
    .input(
      z.object({
        bookId: z.string(),
        authors: z.array(AuthorUpdateDtoSchema).exactOptional(),
        authorsLock: z.boolean().exactOptional(),
        isbn: z.string().exactOptional(),
        isbnLock: z.boolean().exactOptional(),
        links: z.array(WebLinkUpdateDtoSchema).exactOptional(),
        linksLock: z.boolean().exactOptional(),
        notableEntities: z.array(NotableEntityUpdateDtoSchema).exactOptional(),
        notableEntitiesLock: z.boolean().exactOptional(),
        number: z.string().exactOptional(),
        numberLock: z.boolean().exactOptional(),
        numberSort: z.float32().exactOptional(),
        numberSortLock: z.boolean().exactOptional(),
        releaseDate: z.iso.date().exactOptional(),
        releaseDateLock: z.boolean().exactOptional(),
        summary: z.string().exactOptional(),
        summaryLock: z.boolean().exactOptional(),
        tags: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tagsLock: z.boolean().exactOptional(),
        title: z.string().exactOptional(),
        titleLock: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdMetadataRefresh: t.procedure
    .input(z.object({ bookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdNext: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPages: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(z.array(PageDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumber: t.procedure
    .input(
      z.object({
        bookId: z.string(),
        pageNumber: z.int32(),
        convert: z.enum(['jpeg', 'png']).exactOptional(),
        zero_based: z.boolean().default(false).exactOptional(),
        contentNegotiation: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberRaw: t.procedure
    .input(z.object({ bookId: z.string(), pageNumber: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPagesPageNumberThumbnail: t.procedure
    .input(z.object({ bookId: z.string(), pageNumber: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPositions: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(R2PositionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdPrevious: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdProgression: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(R2ProgressionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdProgression: t.procedure
    .input(
      z.object({
        bookId: z.string(),
        device: R2DeviceSchema,
        locator: R2LocatorSchema,
        modified: z.iso.datetime({ offset: true }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdReadProgress: t.procedure
    .input(z.object({ bookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1BooksBookIdReadProgress: t.procedure
    .input(
      z.object({
        bookId: z.string(),
        completed: z.boolean().exactOptional(),
        page: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdReadlists: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(z.array(ReadListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdResourceResource: t.procedure
    .input(z.object({ bookId: z.string(), resource: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnail: t.procedure.input(z.object({ bookId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BooksBookIdThumbnails: t.procedure
    .input(z.object({ bookId: z.string() }))
    .output(z.array(ThumbnailBookDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BooksBookIdThumbnails: t.procedure
    .input(z.object({ bookId: z.string(), selected: z.boolean().exactOptional() }))
    .output(ThumbnailBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ bookId: z.string(), thumbnailId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BooksBookIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ bookId: z.string(), thumbnailId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BooksBookIdThumbnailsThumbnailIdSelected: t.procedure
    .input(z.object({ bookId: z.string(), thumbnailId: z.string() }))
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
    .input(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsGlobal: t.procedure
    .input(z.record(z.string(), ClientSettingGlobalUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsGlobalList: t.procedure
    .output(z.record(z.string(), ClientSettingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientSettingsUser: t.procedure
    .input(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1ClientSettingsUser: t.procedure
    .input(z.record(z.string(), ClientSettingUserUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientSettingsUserList: t.procedure
    .output(z.record(z.string(), ClientSettingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Collections: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z.array(z.string()).exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(CollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CollectionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        ordered: z.boolean().exactOptional(),
        seriesIds: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdSeries: t.procedure
    .input(
      z.object({
        id: z.string(),
        library_id: z.array(z.string()).exactOptional(),
        status: z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])).exactOptional(),
        read_status: z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])).exactOptional(),
        publisher: z.array(z.string()).exactOptional(),
        language: z.array(z.string()).exactOptional(),
        genre: z.array(z.string()).exactOptional(),
        tag: z.array(z.string()).exactOptional(),
        age_rating: z.array(z.string()).exactOptional(),
        release_year: z.array(z.string()).exactOptional(),
        deleted: z.boolean().exactOptional(),
        complete: z.boolean().exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        author: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnail: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CollectionsIdThumbnails: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ThumbnailSeriesCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsIdThumbnails: t.procedure
    .input(z.object({ id: z.string(), selected: z.boolean().exactOptional() }))
    .output(ThumbnailSeriesCollectionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ id: z.string(), thumbnailId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ id: z.string(), thumbnailId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CollectionsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(z.object({ id: z.string(), thumbnailId: z.string() }))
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
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyCss: t.procedure
    .input(z.object({ fontFamily: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FontsResourceFontFamilyFontFile: t.procedure
    .input(z.object({ fontFamily: z.string(), fontFile: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Genres: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1History: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageHistoricalEventDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Languages: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Libraries: t.procedure.output(z.array(LibraryDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Libraries: t.procedure
    .input(LibraryCreationDtoSchema)
    .output(LibraryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LibrariesLibraryId: t.procedure
    .input(z.object({ libraryId: z.string() }))
    .output(LibraryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LibrariesLibraryId: t.procedure
    .input(
      z.object({
        libraryId: z.string(),
        analyzeDimensions: z.boolean().exactOptional(),
        convertToCbz: z.boolean().exactOptional(),
        emptyTrashAfterScan: z.boolean().exactOptional(),
        hashFiles: z.boolean().exactOptional(),
        hashKoreader: z.boolean().exactOptional(),
        hashPages: z.boolean().exactOptional(),
        importBarcodeIsbn: z.boolean().exactOptional(),
        importComicInfoBook: z.boolean().exactOptional(),
        importComicInfoCollection: z.boolean().exactOptional(),
        importComicInfoReadList: z.boolean().exactOptional(),
        importComicInfoSeries: z.boolean().exactOptional(),
        importComicInfoSeriesAppendVolume: z.boolean().exactOptional(),
        importEpubBook: z.boolean().exactOptional(),
        importEpubSeries: z.boolean().exactOptional(),
        importLocalArtwork: z.boolean().exactOptional(),
        importMylarSeries: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        oneshotsDirectory: z.string().exactOptional(),
        repairExtensions: z.boolean().exactOptional(),
        root: z.string().exactOptional(),
        scanCbx: z.boolean().exactOptional(),
        scanDirectoryExclusions: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        scanEpub: z.boolean().exactOptional(),
        scanForceModifiedTime: z.boolean().exactOptional(),
        scanInterval: z
          .enum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY'])
          .exactOptional(),
        scanOnStartup: z.boolean().exactOptional(),
        scanPdf: z.boolean().exactOptional(),
        seriesCover: z
          .enum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST'])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LibrariesLibraryId: t.procedure
    .input(z.object({ libraryId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1LibrariesLibraryId: t.procedure
    .input(
      z.object({
        libraryId: z.string(),
        analyzeDimensions: z.boolean().exactOptional(),
        convertToCbz: z.boolean().exactOptional(),
        emptyTrashAfterScan: z.boolean().exactOptional(),
        hashFiles: z.boolean().exactOptional(),
        hashKoreader: z.boolean().exactOptional(),
        hashPages: z.boolean().exactOptional(),
        importBarcodeIsbn: z.boolean().exactOptional(),
        importComicInfoBook: z.boolean().exactOptional(),
        importComicInfoCollection: z.boolean().exactOptional(),
        importComicInfoReadList: z.boolean().exactOptional(),
        importComicInfoSeries: z.boolean().exactOptional(),
        importComicInfoSeriesAppendVolume: z.boolean().exactOptional(),
        importEpubBook: z.boolean().exactOptional(),
        importEpubSeries: z.boolean().exactOptional(),
        importLocalArtwork: z.boolean().exactOptional(),
        importMylarSeries: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        oneshotsDirectory: z.string().exactOptional(),
        repairExtensions: z.boolean().exactOptional(),
        root: z.string().exactOptional(),
        scanCbx: z.boolean().exactOptional(),
        scanDirectoryExclusions: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        scanEpub: z.boolean().exactOptional(),
        scanForceModifiedTime: z.boolean().exactOptional(),
        scanInterval: z
          .enum(['DISABLED', 'HOURLY', 'EVERY_6H', 'EVERY_12H', 'DAILY', 'WEEKLY'])
          .exactOptional(),
        scanOnStartup: z.boolean().exactOptional(),
        scanPdf: z.boolean().exactOptional(),
        seriesCover: z
          .enum(['FIRST', 'FIRST_UNREAD_OR_FIRST', 'FIRST_UNREAD_OR_LAST', 'LAST'])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdAnalyze: t.procedure
    .input(z.object({ libraryId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdEmptyTrash: t.procedure
    .input(z.object({ libraryId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdMetadataRefresh: t.procedure
    .input(z.object({ libraryId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LibrariesLibraryIdScan: t.procedure
    .input(z.object({ libraryId: z.string(), deep: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LoginSetCookie: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Oauth2Providers: t.procedure.output(z.array(OAuth2ClientDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PageHashes: t.procedure
    .input(
      z.object({
        action: z.array(z.enum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])).exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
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
      z.object({
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PagePageHashUnknownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesUnknownPageHashThumbnail: t.procedure
    .input(z.object({ pageHash: z.string(), resize: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHash: t.procedure
    .input(
      z.object({
        pageHash: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PagePageHashMatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteAll: t.procedure
    .input(z.object({ pageHash: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PageHashesPageHashDeleteMatch: t.procedure
    .input(
      z.object({
        pageHash: z.string(),
        bookId: z.string(),
        fileName: z.string(),
        fileSize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        mediaType: z.string(),
        pageNumber: z.int32(),
        url: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PageHashesPageHashThumbnail: t.procedure
    .input(z.object({ pageHash: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Publishers: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Readlists: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z.array(z.string()).exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(ReadListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1ReadlistsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        bookIds: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        ordered: z.boolean().exactOptional(),
        summary: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooks: t.procedure
    .input(
      z.object({
        id: z.string(),
        library_id: z.array(z.string()).exactOptional(),
        read_status: z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])).exactOptional(),
        tag: z.array(z.string()).exactOptional(),
        media_status: z
          .array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED']))
          .exactOptional(),
        deleted: z.boolean().exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        author: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdNext: t.procedure
    .input(z.object({ id: z.string(), bookId: z.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdBooksBookIdPrevious: t.procedure
    .input(z.object({ id: z.string(), bookId: z.string() }))
    .output(BookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdFile: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TachiyomiReadProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdReadProgressTachiyomi: t.procedure
    .input(z.object({ id: z.string(), lastBookRead: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnail: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ReadlistsIdThumbnails: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ThumbnailReadListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReadlistsIdThumbnails: t.procedure
    .input(z.object({ id: z.string(), selected: z.boolean().exactOptional() }))
    .output(ThumbnailReadListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ id: z.string(), thumbnailId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReadlistsIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ id: z.string(), thumbnailId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReadlistsIdThumbnailsThumbnailIdSelected: t.procedure
    .input(z.object({ id: z.string(), thumbnailId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Releases: t.procedure.output(z.array(ReleaseDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Series: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z.array(z.string()).exactOptional(),
        collection_id: z.array(z.string()).exactOptional(),
        status: z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])).exactOptional(),
        read_status: z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])).exactOptional(),
        publisher: z.array(z.string()).exactOptional(),
        language: z.array(z.string()).exactOptional(),
        genre: z.array(z.string()).exactOptional(),
        tag: z.array(z.string()).exactOptional(),
        age_rating: z.array(z.string()).exactOptional(),
        release_year: z.array(z.string()).exactOptional(),
        sharing_label: z.array(z.string()).exactOptional(),
        deleted: z.boolean().exactOptional(),
        complete: z.boolean().exactOptional(),
        oneshot: z.boolean().exactOptional(),
        unpaged: z.boolean().exactOptional(),
        search_regex: z.string().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        author: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesAlphabeticalGroups: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z.array(z.string()).exactOptional(),
        collection_id: z.array(z.string()).exactOptional(),
        status: z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])).exactOptional(),
        read_status: z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])).exactOptional(),
        publisher: z.array(z.string()).exactOptional(),
        language: z.array(z.string()).exactOptional(),
        genre: z.array(z.string()).exactOptional(),
        tag: z.array(z.string()).exactOptional(),
        age_rating: z.array(z.string()).exactOptional(),
        release_year: z.array(z.string()).exactOptional(),
        sharing_label: z.array(z.string()).exactOptional(),
        deleted: z.boolean().exactOptional(),
        complete: z.boolean().exactOptional(),
        oneshot: z.boolean().exactOptional(),
        search_regex: z.string().exactOptional(),
        author: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(GroupCountDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesLatest: t.procedure
    .input(
      z.object({
        library_id: z.array(z.string()).exactOptional(),
        deleted: z.boolean().exactOptional(),
        oneshot: z.boolean().exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesList: t.procedure
    .input(
      z.object({
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        condition: SearchConditionSeriesSchema.exactOptional(),
        fullTextSearch: z.string().exactOptional(),
      }),
    )
    .output(PageSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesListAlphabeticalGroups: t.procedure
    .input(SeriesSearchSchema)
    .output(z.array(GroupCountDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesNew: t.procedure
    .input(
      z.object({
        library_id: z.array(z.string()).exactOptional(),
        deleted: z.boolean().exactOptional(),
        oneshot: z.boolean().exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesReleaseDates: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesUpdated: t.procedure
    .input(
      z.object({
        library_id: z.array(z.string()).exactOptional(),
        deleted: z.boolean().exactOptional(),
        oneshot: z.boolean().exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesId: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdAnalyze: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdBooks: t.procedure
    .input(
      z.object({
        seriesId: z.string(),
        media_status: z
          .array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED']))
          .exactOptional(),
        read_status: z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])).exactOptional(),
        tag: z.array(z.string()).exactOptional(),
        deleted: z.boolean().exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        author: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageBookDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdCollections: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .output(z.array(CollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdFile: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdFile: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SeriesSeriesIdMetadata: t.procedure
    .input(
      z.object({
        seriesId: z.string(),
        ageRating: z.int32().exactOptional(),
        ageRatingLock: z.boolean().exactOptional(),
        alternateTitles: z.array(AlternateTitleUpdateDtoSchema).exactOptional(),
        alternateTitlesLock: z.boolean().exactOptional(),
        genres: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        genresLock: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        languageLock: z.boolean().exactOptional(),
        links: z.array(WebLinkUpdateDtoSchema).exactOptional(),
        linksLock: z.boolean().exactOptional(),
        publisher: z.string().exactOptional(),
        publisherLock: z.boolean().exactOptional(),
        readingDirection: z
          .enum(['LEFT_TO_RIGHT', 'RIGHT_TO_LEFT', 'VERTICAL', 'WEBTOON'])
          .exactOptional(),
        readingDirectionLock: z.boolean().exactOptional(),
        sharingLabels: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        sharingLabelsLock: z.boolean().exactOptional(),
        status: z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS']).exactOptional(),
        statusLock: z.boolean().exactOptional(),
        summary: z.string().exactOptional(),
        summaryLock: z.boolean().exactOptional(),
        tags: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tagsLock: z.boolean().exactOptional(),
        title: z.string().exactOptional(),
        titleLock: z.boolean().exactOptional(),
        titleSort: z.string().exactOptional(),
        titleSortLock: z.boolean().exactOptional(),
        totalBookCount: z.int32().exactOptional(),
        totalBookCountLock: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdMetadataRefresh: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdReadProgress: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnail: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .output(z.array(ThumbnailSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SeriesSeriesIdThumbnails: t.procedure
    .input(z.object({ seriesId: z.string(), selected: z.boolean().exactOptional() }))
    .output(ThumbnailSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ seriesId: z.string(), thumbnailId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SeriesSeriesIdThumbnailsThumbnailId: t.procedure
    .input(z.object({ seriesId: z.string(), thumbnailId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelected: t.procedure
    .input(z.object({ seriesId: z.string(), thumbnailId: z.string() }))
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
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SyncpointsMe: t.procedure
    .input(z.object({ key_id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tags: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsBook: t.procedure
    .input(
      z.object({
        series_id: z.string().exactOptional(),
        readlist_id: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsSeries: t.procedure
    .input(
      z.object({
        library_id: z.string().exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tasks: t.procedure.output(z.int32()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1TransientBooks: t.procedure
    .input(ScanRequestDtoSchema)
    .output(z.array(TransientBookDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TransientBooksIdAnalyze: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TransientBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransientBooksIdPagesPageNumber: t.procedure
    .input(z.object({ id: z.string(), pageNumber: z.int32() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgeRatings: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageIntegerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Authors: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        role: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        series_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        readlist_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageAuthorDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsNames: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        role: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        series_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        readlist_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthorsRoles: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        series_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        readlist_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Genres: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Languages: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Publishers: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesReleaseYears: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(z.object({ seriesId: z.string() }))
    .output(TachiyomiReadProgressV2DtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SeriesSeriesIdReadProgressTachiyomi: t.procedure
    .input(z.object({ seriesId: z.string(), lastBookNumberSortRead: z.float32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingLabels: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        series_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        readlist_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        include: z.enum(['SERIES', 'BOOK', 'BOTH']).exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure.output(z.array(UserDtoSchema)).query(() => {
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
      z.object({
        unpaged: z.boolean().exactOptional(),
        page: z.int().default(0).exactOptional(),
        size: z.int().default(20).exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageAuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(z.object({ 'remember-me': z.boolean().exactOptional() }))
    .output(UserDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeApiKeys: t.procedure.output(z.array(ApiKeyDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2UsersMeApiKeys: t.procedure
    .input(ApiKeyRequestDtoSchema)
    .output(ApiKeyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersMeApiKeysKeyId: t.procedure
    .input(z.object({ keyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeAuthenticationActivity: t.procedure
    .input(
      z.object({
        unpaged: z.boolean().exactOptional(),
        page: z.int().default(0).exactOptional(),
        size: z.int().default(20).exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PageAuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersMePassword: t.procedure.input(PasswordUpdateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2UsersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2UsersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ageRestriction: AgeRestrictionUpdateDtoSchema.exactOptional(),
        labelsAllow: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        labelsExclude: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        roles: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        sharedLibraries: SharedLibrariesUpdateDtoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersIdAuthenticationActivityLatest: t.procedure
    .input(z.object({ id: z.string(), apikey_id: z.string().exactOptional() }))
    .output(AuthenticationActivityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2UsersIdPassword: t.procedure
    .input(z.object({ id: z.string(), password: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntities: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        series_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        readlist_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageResponseNotableEntityDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesKinds: t.procedure
    .input(
      z.object({
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        series_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        readlist_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageResponseStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotableEntitiesNames: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        library_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        collection_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        series_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        readlist_id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unpaged: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(PageResponseStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
