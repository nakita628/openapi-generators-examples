import { os } from '@orpc/server'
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

export const getApiLogout = os
  .route({
    method: 'GET',
    path: '/api/logout',
    tags: ['User session'],
    summary: 'Logout',
    description: 'Invalidates the current session and clean up any remember-me authentication.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogout = os
  .route({
    method: 'POST',
    path: '/api/logout',
    tags: ['User session'],
    summary: 'Logout',
    description: 'Invalidates the current session and clean up any remember-me authentication.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AgeRatings = os
  .route({
    method: 'GET',
    path: '/api/v1/age-ratings',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List age ratings',
    description: 'Use GET /v2/age-ratings instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Announcements = os
  .route({
    method: 'GET',
    path: '/api/v1/announcements',
    tags: ['Announcements'],
    summary: 'Retrieve announcements',
    description: 'Required role: **ADMIN**',
  })
  .output(JsonFeedDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1Announcements = os
  .route({
    method: 'PUT',
    path: '/api/v1/announcements',
    tags: ['Announcements'],
    summary: 'Mark announcements as read',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Authors = os
  .route({
    method: 'GET',
    path: '/api/v1/authors',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List authors',
    description: 'Use GET /api/v2/authors instead. Deprecated since 1.20.0.',
    deprecated: true,
  })
  .input(
    z.object({
      search: z.string().default('').exactOptional(),
      library_id: z.string().exactOptional(),
      collection_id: z.string().exactOptional(),
      series_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(AuthorDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AuthorsNames = os
  .route({
    method: 'GET',
    path: '/api/v1/authors/names',
    tags: ['Deprecated', 'Referential metadata'],
    summary: "List authors' names",
    description: 'Use GET /v2/authors/names instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(z.object({ search: z.string().default('').exactOptional() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AuthorsRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/authors/roles',
    tags: ['Deprecated', 'Referential metadata'],
    summary: "List authors' roles",
    description: 'Use GET /v2/authors/roles instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Books = os
  .route({
    method: 'GET',
    path: '/api/v1/books',
    tags: ['Books', 'Deprecated'],
    summary: 'List books',
    description: 'Use POST /api/v1/books/list instead. Deprecated since 1.19.0.',
    deprecated: true,
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      media_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        )
        .exactOptional(),
      read_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
        )
        .exactOptional(),
      released_after: z.iso.date().exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksDuplicates = os
  .route({
    method: 'GET',
    path: '/api/v1/books/duplicates',
    tags: ['Books'],
    summary: 'List duplicate books',
    description: 'Return books that have the same file hash.\n\nRequired role: **ADMIN**',
  })
  .input(
    z.object({
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksImport = os
  .route({
    method: 'POST',
    path: '/api/v1/books/import',
    tags: ['Import'],
    summary: 'Import books',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(BookImportBatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksLatest = os
  .route({
    method: 'GET',
    path: '/api/v1/books/latest',
    tags: ['Books'],
    summary: 'List latest books',
    description: 'Return newly added or updated books.',
  })
  .input(
    z.object({
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksList = os
  .route({ method: 'POST', path: '/api/v1/books/list', tags: ['Books'], summary: 'List books' })
  .input(
    z.object({
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      condition: SearchConditionBookSchema.exactOptional(),
      fullTextSearch: z.string().exactOptional(),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1BooksMetadata = os
  .route({
    method: 'PATCH',
    path: '/api/v1/books/metadata',
    tags: ['Books'],
    summary: 'Update book metadata in bulk',
    description:
      "Set a field to null to unset the metadata. You can omit fields you don't want to update.\n\nRequired role: **ADMIN**",
    successStatus: 204,
  })
  .input(
    z
      .record(z.string(), BookMetadataUpdateDtoSchema)
      .meta({
        description:
          "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksOndeck = os
  .route({
    method: 'GET',
    path: '/api/v1/books/ondeck',
    tags: ['Books'],
    summary: 'List books on deck',
    description:
      'Return first unread book of series with at least one book read and no books in progress.',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BooksThumbnails = os
  .route({
    method: 'PUT',
    path: '/api/v1/books/thumbnails',
    tags: ['Book Poster'],
    summary: 'Regenerate books posters',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ for_bigger_result_only: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookId = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}',
    tags: ['Books'],
    summary: 'Get book details',
  })
  .input(z.object({ bookId: z.string() }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksBookIdAnalyze = os
  .route({
    method: 'POST',
    path: '/api/v1/books/{bookId}/analyze',
    tags: ['Books'],
    summary: 'Analyze book',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ bookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/file',
    tags: ['Books'],
    summary: 'Download book file',
    description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(z.object({ bookId: z.string() }))
  .output(StreamingResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BooksBookIdFile = os
  .route({
    method: 'DELETE',
    path: '/api/v1/books/{bookId}/file',
    tags: ['Books'],
    summary: 'Delete book file',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ bookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/file/*',
    tags: ['Books'],
    summary: 'Download book file',
    description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(z.object({ bookId: z.string() }))
  .output(StreamingResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifest = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest",
  })
  .input(z.object({ bookId: z.string() }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestDivina = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/divina',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (DiViNa)",
  })
  .input(z.object({ bookId: z.string() }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestEpub = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/epub',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (Epub)",
  })
  .input(z.object({ bookId: z.string() }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestPdf = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/pdf',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (PDF)",
  })
  .input(z.object({ bookId: z.string() }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1BooksBookIdMetadata = os
  .route({
    method: 'PATCH',
    path: '/api/v1/books/{bookId}/metadata',
    tags: ['Books'],
    summary: 'Update book metadata',
    description:
      "Set a field to null to unset the metadata. You can omit fields you don't want to update.\n\nRequired role: **ADMIN**",
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksBookIdMetadataRefresh = os
  .route({
    method: 'POST',
    path: '/api/v1/books/{bookId}/metadata/refresh',
    tags: ['Books'],
    summary: 'Refresh book metadata',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ bookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdNext = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/next',
    tags: ['Books'],
    summary: 'Get next book in series',
  })
  .input(z.object({ bookId: z.string() }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPages = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/pages',
    tags: ['Book Pages'],
    summary: 'List book pages',
  })
  .input(z.object({ bookId: z.string() }))
  .output(z.array(PageDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPagesPageNumber = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/pages/{pageNumber}',
    tags: ['Book Pages'],
    summary: 'Get book page image',
    description: 'Required role: **PAGE_STREAMING**',
  })
  .input(
    z.object({
      bookId: z.string(),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      convert: z.enum(['jpeg', 'png']).exactOptional(),
      zero_based: z.stringbool().default(false).exactOptional(),
      contentNegotiation: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPagesPageNumberRaw = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/pages/{pageNumber}/raw',
    tags: ['Book Pages'],
    summary: 'Get raw book page',
    description:
      'Returns the book page in raw format, without content negotiation.\n\nRequired role: **PAGE_STREAMING**',
  })
  .input(
    z.object({
      bookId: z.string(),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPagesPageNumberThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/pages/{pageNumber}/thumbnail',
    tags: ['Book Pages'],
    summary: 'Get book page thumbnail',
    description: 'The image is resized to 300px on the largest dimension.',
  })
  .input(
    z.object({
      bookId: z.string(),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPositions = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/positions',
    tags: ['WebPub Manifest'],
    summary: "List book's positions",
    description:
      'The Positions API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
  })
  .input(z.object({ bookId: z.string() }))
  .output(R2PositionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPrevious = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/previous',
    tags: ['Books'],
    summary: 'Get previous book in series',
  })
  .input(z.object({ bookId: z.string() }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdProgression = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/progression',
    tags: ['WebPub Manifest'],
    summary: 'Get book progression',
    description:
      'The Progression API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
  })
  .input(z.object({ bookId: z.string() }))
  .output(R2ProgressionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BooksBookIdProgression = os
  .route({
    method: 'PUT',
    path: '/api/v1/books/{bookId}/progression',
    tags: ['WebPub Manifest'],
    summary: 'Mark book progression',
    description:
      'The Progression API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
    successStatus: 204,
  })
  .input(
    z.object({
      bookId: z.string(),
      device: R2DeviceSchema,
      locator: R2LocatorSchema,
      modified: z.iso.datetime({ offset: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BooksBookIdReadProgress = os
  .route({
    method: 'DELETE',
    path: '/api/v1/books/{bookId}/read-progress',
    tags: ['Books'],
    summary: 'Mark book as unread',
    description: 'Mark book as unread',
    successStatus: 204,
  })
  .input(z.object({ bookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1BooksBookIdReadProgress = os
  .route({
    method: 'PATCH',
    path: '/api/v1/books/{bookId}/read-progress',
    tags: ['Books'],
    summary: "Mark book's read progress",
    description: 'Mark book as read and/or change page progress.',
    successStatus: 204,
  })
  .input(
    z.object({
      bookId: z.string(),
      completed: z.boolean().exactOptional(),
      page: z.int32().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdReadlists = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/readlists',
    tags: ['Books'],
    summary: "List book's readlists",
  })
  .input(z.object({ bookId: z.string() }))
  .output(z.array(ReadListDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdResourceResource = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/resource/{resource}',
    tags: ['WebPub Manifest'],
    summary: 'Get Epub resource',
    description: 'Return a resource from within an Epub book.',
  })
  .input(z.object({ bookId: z.string(), resource: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnail',
    tags: ['Book Poster'],
    summary: "Get book's poster image",
  })
  .input(z.object({ bookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnails',
    tags: ['Book Poster'],
    summary: 'List book posters',
  })
  .input(z.object({ bookId: z.string() }))
  .output(z.array(ThumbnailBookDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksBookIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/books/{bookId}/thumbnails',
    tags: ['Book Poster'],
    summary: 'Add book poster',
    description: 'Required role: **ADMIN**',
  })
  .input(z.object({ bookId: z.string(), selected: z.stringbool().exactOptional() }))
  .output(ThumbnailBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}',
    tags: ['Book Poster'],
    summary: 'Get book poster image',
  })
  .input(z.object({ bookId: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BooksBookIdThumbnailsThumbnailId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}',
    tags: ['Book Poster'],
    summary: 'Delete book poster',
    description: 'Only uploaded posters can be deleted.\n\nRequired role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ bookId: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BooksBookIdThumbnailsThumbnailIdSelected = os
  .route({
    method: 'PUT',
    path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}/selected',
    tags: ['Book Poster'],
    summary: 'Mark book poster as selected',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ bookId: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Claim = os
  .route({
    method: 'GET',
    path: '/api/v1/claim',
    tags: ['Claim'],
    summary: 'Retrieve claim status',
    description: 'Check whether this server has already been claimed.',
  })
  .output(ClaimStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Claim = os
  .route({
    method: 'POST',
    path: '/api/v1/claim',
    tags: ['Claim'],
    summary: 'Claim server',
    description: 'Creates an admin user with the provided credentials.',
  })
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ClientSettingsGlobal = os
  .route({
    method: 'DELETE',
    path: '/api/v1/client-settings/global',
    tags: ['Client settings'],
    summary: 'Delete global settings',
    description:
      "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
    successStatus: 204,
  })
  .input(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1ClientSettingsGlobal = os
  .route({
    method: 'PATCH',
    path: '/api/v1/client-settings/global',
    tags: ['Client settings'],
    summary: 'Save global settings',
    description:
      "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
    successStatus: 204,
  })
  .input(z.record(z.string(), ClientSettingGlobalUpdateDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientSettingsGlobalList = os
  .route({
    method: 'GET',
    path: '/api/v1/client-settings/global/list',
    tags: ['Client settings'],
    summary: 'Retrieve global client settings',
    description:
      "For unauthenticated users, only settings with 'allowUnauthorized=true' will be returned.",
  })
  .output(z.record(z.string(), ClientSettingDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ClientSettingsUser = os
  .route({
    method: 'DELETE',
    path: '/api/v1/client-settings/user',
    tags: ['Client settings'],
    summary: 'Delete user settings',
    description:
      "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
    successStatus: 204,
  })
  .input(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1ClientSettingsUser = os
  .route({
    method: 'PATCH',
    path: '/api/v1/client-settings/user',
    tags: ['Client settings'],
    summary: 'Save user settings',
    description:
      "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
    successStatus: 204,
  })
  .input(z.record(z.string(), ClientSettingUserUpdateDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientSettingsUserList = os
  .route({
    method: 'GET',
    path: '/api/v1/client-settings/user/list',
    tags: ['Client settings'],
    summary: 'Retrieve user client settings',
  })
  .output(z.record(z.string(), ClientSettingDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Collections = os
  .route({
    method: 'GET',
    path: '/api/v1/collections',
    tags: ['Collections'],
    summary: 'List collections',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageCollectionDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Collections = os
  .route({
    method: 'POST',
    path: '/api/v1/collections',
    tags: ['Collections'],
    summary: 'Create collection',
    description: 'Required role: **ADMIN**',
  })
  .input(CollectionCreationDtoSchema)
  .output(CollectionDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsId = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}',
    tags: ['Collections'],
    summary: 'Get collection details',
  })
  .input(z.object({ id: z.string() }))
  .output(CollectionDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CollectionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/collections/{id}',
    tags: ['Collections'],
    summary: 'Delete collection',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1CollectionsId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/collections/{id}',
    tags: ['Collections'],
    summary: 'Update collection',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string().exactOptional(),
      ordered: z.boolean().exactOptional(),
      seriesIds: z.array(z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsIdSeries = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}/series',
    tags: ['Collection Series'],
    summary: "List collection's series",
  })
  .input(
    z.object({
      id: z.string(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
        )
        .exactOptional(),
      read_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
        )
        .exactOptional(),
      publisher: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      language: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genre: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      age_rating: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      release_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      complete: z.stringbool().exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      author: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}/thumbnail',
    tags: ['Collection Poster'],
    summary: "Get collection's poster image",
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}/thumbnails',
    tags: ['Collection Poster'],
    summary: "List collection's posters",
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(ThumbnailSeriesCollectionDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CollectionsIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/collections/{id}/thumbnails',
    tags: ['Collection Poster'],
    summary: 'Add collection poster',
    description: 'Required role: **ADMIN**',
  })
  .input(z.object({ id: z.string(), selected: z.stringbool().exactOptional() }))
  .output(ThumbnailSeriesCollectionDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}',
    tags: ['Collection Poster'],
    summary: 'Get collection poster image',
  })
  .input(z.object({ id: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CollectionsIdThumbnailsThumbnailId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}',
    tags: ['Collection Poster'],
    summary: 'Delete collection poster',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ id: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CollectionsIdThumbnailsThumbnailIdSelected = os
  .route({
    method: 'PUT',
    path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}/selected',
    tags: ['Collection Poster'],
    summary: 'Mark collection poster as selected',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ id: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Filesystem = os
  .route({
    method: 'POST',
    path: '/api/v1/filesystem',
    tags: ['File system'],
    summary: 'Directory listing',
    description:
      "List folders and files from the host server's file system. If no request body is passed then the root directories are returned.\n\nRequired role: **ADMIN**",
  })
  .input(DirectoryRequestDtoSchema)
  .output(DirectoryListingDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FontsFamilies = os
  .route({
    method: 'GET',
    path: '/api/v1/fonts/families',
    tags: ['Fonts'],
    summary: 'List font families',
    description: 'List all available font families.',
  })
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FontsResourceFontFamilyCss = os
  .route({
    method: 'GET',
    path: '/api/v1/fonts/resource/{fontFamily}/css',
    tags: ['Fonts'],
    summary: 'Download CSS file',
    description:
      'Download a CSS file with the @font-face block for the font family. This is used by the Epub Reader to change fonts.',
  })
  .input(z.object({ fontFamily: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FontsResourceFontFamilyFontFile = os
  .route({
    method: 'GET',
    path: '/api/v1/fonts/resource/{fontFamily}/{fontFile}',
    tags: ['Fonts'],
    summary: 'Download font file',
  })
  .input(z.object({ fontFamily: z.string(), fontFile: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Genres = os
  .route({
    method: 'GET',
    path: '/api/v1/genres',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List genres',
    description: 'Use GET /v2/genres instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1History = os
  .route({
    method: 'GET',
    path: '/api/v1/history',
    tags: ['History'],
    summary: 'List historical events',
    description: 'Required role: **ADMIN**',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageHistoricalEventDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Languages = os
  .route({
    method: 'GET',
    path: '/api/v1/languages',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List languages',
    description: 'Use GET /v2/languages instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Libraries = os
  .route({
    method: 'GET',
    path: '/api/v1/libraries',
    tags: ['Libraries'],
    summary: 'List all libraries',
    description: "The libraries are filtered based on the current user's permissions",
  })
  .output(z.array(LibraryDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Libraries = os
  .route({
    method: 'POST',
    path: '/api/v1/libraries',
    tags: ['Libraries'],
    summary: 'Create a library',
    description: 'Required role: **ADMIN**',
  })
  .input(LibraryCreationDtoSchema)
  .output(LibraryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LibrariesLibraryId = os
  .route({
    method: 'GET',
    path: '/api/v1/libraries/{libraryId}',
    tags: ['Libraries'],
    summary: 'Get details for a single library',
  })
  .input(z.object({ libraryId: z.string() }))
  .output(LibraryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1LibrariesLibraryId = os
  .route({
    method: 'PUT',
    path: '/api/v1/libraries/{libraryId}',
    tags: ['Deprecated', 'Libraries'],
    summary: 'Update a library',
    description:
      'Use PATCH /api/v1/libraries/{libraryId} instead. Deprecated since 1.3.0.\n\nRequired role: **ADMIN**',
    deprecated: true,
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LibrariesLibraryId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/libraries/{libraryId}',
    tags: ['Libraries'],
    summary: 'Delete a library',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(z.object({ libraryId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1LibrariesLibraryId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/libraries/{libraryId}',
    tags: ['Libraries'],
    summary: 'Update a library',
    description: "You can omit fields you don't want to update\n\nRequired role: **ADMIN**",
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LibrariesLibraryIdAnalyze = os
  .route({
    method: 'POST',
    path: '/api/v1/libraries/{libraryId}/analyze',
    tags: ['Libraries'],
    summary: 'Analyze a library',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ libraryId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LibrariesLibraryIdEmptyTrash = os
  .route({
    method: 'POST',
    path: '/api/v1/libraries/{libraryId}/empty-trash',
    tags: ['Libraries'],
    summary: 'Empty trash for a library',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ libraryId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LibrariesLibraryIdMetadataRefresh = os
  .route({
    method: 'POST',
    path: '/api/v1/libraries/{libraryId}/metadata/refresh',
    tags: ['Libraries'],
    summary: 'Refresh metadata for a library',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ libraryId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LibrariesLibraryIdScan = os
  .route({
    method: 'POST',
    path: '/api/v1/libraries/{libraryId}/scan',
    tags: ['Libraries'],
    summary: 'Scan a library',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ libraryId: z.string(), deep: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LoginSetCookie = os
  .route({
    method: 'GET',
    path: '/api/v1/login/set-cookie',
    tags: ['User session'],
    summary: 'Set cookie',
    description:
      'Forcefully return Set-Cookie header, even if the session is contained in the X-Auth-Token header.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Oauth2Providers = os
  .route({
    method: 'GET',
    path: '/api/v1/oauth2/providers',
    tags: ['OAuth2'],
    summary: 'List registered OAuth2 providers',
  })
  .output(z.array(OAuth2ClientDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PageHashes = os
  .route({
    method: 'GET',
    path: '/api/v1/page-hashes',
    tags: ['Duplicate Pages'],
    summary: 'List known duplicates',
    description: 'Required role: **ADMIN**',
  })
  .input(
    z.object({
      action: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PagePageHashKnownDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PageHashes = os
  .route({
    method: 'PUT',
    path: '/api/v1/page-hashes',
    tags: ['Duplicate Pages'],
    summary: 'Mark duplicate page as known',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(PageHashCreationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PageHashesUnknown = os
  .route({
    method: 'GET',
    path: '/api/v1/page-hashes/unknown',
    tags: ['Duplicate Pages'],
    summary: 'List unknown duplicates',
    description: 'Required role: **ADMIN**',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PagePageHashUnknownDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PageHashesUnknownPageHashThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/page-hashes/unknown/{pageHash}/thumbnail',
    tags: ['Duplicate Pages'],
    summary: 'Get unknown duplicate image thumbnail',
    description: 'Required role: **ADMIN**',
  })
  .input(
    z.object({
      pageHash: z.string(),
      resize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PageHashesPageHash = os
  .route({
    method: 'GET',
    path: '/api/v1/page-hashes/{pageHash}',
    tags: ['Duplicate Pages'],
    summary: 'List duplicate matches',
    description: 'Required role: **ADMIN**',
  })
  .input(
    z.object({
      pageHash: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PagePageHashMatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PageHashesPageHashDeleteAll = os
  .route({
    method: 'POST',
    path: '/api/v1/page-hashes/{pageHash}/delete-all',
    tags: ['Duplicate Pages'],
    summary: 'Delete all duplicate pages by hash',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ pageHash: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PageHashesPageHashDeleteMatch = os
  .route({
    method: 'POST',
    path: '/api/v1/page-hashes/{pageHash}/delete-match',
    tags: ['Duplicate Pages'],
    summary: 'Delete specific duplicate page',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PageHashesPageHashThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/page-hashes/{pageHash}/thumbnail',
    tags: ['Duplicate Pages'],
    summary: 'Get known duplicate image thumbnail',
    description: 'Required role: **ADMIN**',
  })
  .input(z.object({ pageHash: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Publishers = os
  .route({
    method: 'GET',
    path: '/api/v1/publishers',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List publishers',
    description: 'Use GET /v2/publishers instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Readlists = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists',
    tags: ['Readlists'],
    summary: 'List readlists',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageReadListDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Readlists = os
  .route({
    method: 'POST',
    path: '/api/v1/readlists',
    tags: ['Readlists'],
    summary: 'Create readlist',
    description: 'Required role: **ADMIN**',
  })
  .input(ReadListCreationDtoSchema)
  .output(ReadListDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReadlistsMatchComicrack = os
  .route({
    method: 'POST',
    path: '/api/v1/readlists/match/comicrack',
    tags: ['ComicRack'],
    summary: 'Match ComicRack list',
    description: 'Required role: **ADMIN**',
  })
  .output(ReadListRequestMatchDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsId = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}',
    tags: ['Readlists'],
    summary: 'Get readlist details',
  })
  .input(z.object({ id: z.string() }))
  .output(ReadListDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ReadlistsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/readlists/{id}',
    tags: ['Readlists'],
    summary: 'Delete readlist',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1ReadlistsId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/readlists/{id}',
    tags: ['Readlists'],
    summary: 'Update readlist',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string(),
      bookIds: z.array(z.string()).exactOptional(),
      name: z.string().exactOptional(),
      ordered: z.boolean().exactOptional(),
      summary: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdBooks = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/books',
    tags: ['Readlist Books'],
    summary: "List readlist's books",
  })
  .input(
    z.object({
      id: z.string(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      read_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
        )
        .exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      media_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      author: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdBooksBookIdNext = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/books/{bookId}/next',
    tags: ['Readlist Books'],
    summary: 'Get next book in readlist',
  })
  .input(z.object({ id: z.string(), bookId: z.string() }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdBooksBookIdPrevious = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/books/{bookId}/previous',
    tags: ['Readlist Books'],
    summary: 'Get previous book in readlist',
  })
  .input(z.object({ id: z.string(), bookId: z.string() }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/file',
    tags: ['Readlists'],
    summary: 'Download readlist',
    description: 'Download the whole readlist as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(z.object({ id: z.string() }))
  .output(StreamingResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdReadProgressTachiyomi = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/read-progress/tachiyomi',
    tags: ['Mihon'],
    summary: 'Get readlist read progress (Mihon)',
    description: 'Mihon specific, due to how read progress is handled in Mihon.',
  })
  .input(z.object({ id: z.string() }))
  .output(TachiyomiReadProgressDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ReadlistsIdReadProgressTachiyomi = os
  .route({
    method: 'PUT',
    path: '/api/v1/readlists/{id}/read-progress/tachiyomi',
    tags: ['Mihon'],
    summary: 'Update readlist read progress (Mihon)',
    description: 'Mihon specific, due to how read progress is handled in Mihon.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), lastBookRead: z.int32() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/thumbnail',
    tags: ['Readlist Poster'],
    summary: "Get readlist's poster image",
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/thumbnails',
    tags: ['Readlist Poster'],
    summary: "List readlist's posters",
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(ThumbnailReadListDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReadlistsIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/readlists/{id}/thumbnails',
    tags: ['Readlist Poster'],
    summary: 'Add readlist poster',
    description: 'Required role: **ADMIN**',
  })
  .input(z.object({ id: z.string(), selected: z.stringbool().exactOptional() }))
  .output(ThumbnailReadListDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}',
    tags: ['Readlist Poster'],
    summary: 'Get readlist poster image',
  })
  .input(z.object({ id: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ReadlistsIdThumbnailsThumbnailId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}',
    tags: ['Readlist Poster'],
    summary: 'Delete readlist poster',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ id: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ReadlistsIdThumbnailsThumbnailIdSelected = os
  .route({
    method: 'PUT',
    path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}/selected',
    tags: ['Readlist Poster'],
    summary: 'Mark readlist poster as selected',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ id: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Releases = os
  .route({
    method: 'GET',
    path: '/api/v1/releases',
    tags: ['Releases'],
    summary: 'List releases',
    description: 'Required role: **ADMIN**',
  })
  .output(z.array(ReleaseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Series = os
  .route({
    method: 'GET',
    path: '/api/v1/series',
    tags: ['Series', 'Deprecated'],
    summary: 'List series',
    description: 'Use POST /api/v1/series/list instead. Deprecated since 1.19.0.',
    deprecated: true,
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
        )
        .exactOptional(),
      read_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
        )
        .exactOptional(),
      publisher: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      language: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genre: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      age_rating: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      release_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sharing_label: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      complete: z.stringbool().exactOptional(),
      oneshot: z.stringbool().exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      search_regex: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      author: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesAlphabeticalGroups = os
  .route({
    method: 'GET',
    path: '/api/v1/series/alphabetical-groups',
    tags: ['Series', 'Deprecated'],
    summary: 'List series groups',
    description:
      'Use POST /api/v1/series/list/alphabetical-groups instead. Deprecated since 1.19.0.',
    deprecated: true,
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
        )
        .exactOptional(),
      read_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
        )
        .exactOptional(),
      publisher: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      language: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genre: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      age_rating: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      release_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sharing_label: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      complete: z.stringbool().exactOptional(),
      oneshot: z.stringbool().exactOptional(),
      search_regex: z.string().exactOptional(),
      author: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(GroupCountDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesLatest = os
  .route({
    method: 'GET',
    path: '/api/v1/series/latest',
    tags: ['Series'],
    summary: 'List latest series',
    description: 'Return recently added or updated series.',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      oneshot: z.stringbool().exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesList = os
  .route({ method: 'POST', path: '/api/v1/series/list', tags: ['Series'], summary: 'List series' })
  .input(
    z.object({
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      condition: SearchConditionSeriesSchema.exactOptional(),
      fullTextSearch: z.string().exactOptional(),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesListAlphabeticalGroups = os
  .route({
    method: 'POST',
    path: '/api/v1/series/list/alphabetical-groups',
    tags: ['Series'],
    summary: 'List series groups',
    description: 'List series grouped by the first character of their sort title.',
  })
  .input(SeriesSearchSchema)
  .output(z.array(GroupCountDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesNew = os
  .route({
    method: 'GET',
    path: '/api/v1/series/new',
    tags: ['Series'],
    summary: 'List new series',
    description: 'Return newly added series.',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      oneshot: z.stringbool().exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesReleaseDates = os
  .route({
    method: 'GET',
    path: '/api/v1/series/release-dates',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List series release dates',
    description: 'Use GET /v2/series/release-years instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesUpdated = os
  .route({
    method: 'GET',
    path: '/api/v1/series/updated',
    tags: ['Series'],
    summary: 'List updated series',
    description: 'Return recently updated series, but not newly added ones.',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      oneshot: z.stringbool().exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesId = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}',
    tags: ['Series'],
    summary: 'Get series details',
  })
  .input(z.object({ seriesId: z.string() }))
  .output(SeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesSeriesIdAnalyze = os
  .route({
    method: 'POST',
    path: '/api/v1/series/{seriesId}/analyze',
    tags: ['Series'],
    summary: 'Analyze series',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ seriesId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdBooks = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/books',
    tags: ['Series', 'Deprecated'],
    summary: "List series' books",
    description: 'Use POST /api/v1/books/list instead. Deprecated since 1.19.0.',
    deprecated: true,
  })
  .input(
    z.object({
      seriesId: z.string(),
      media_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        )
        .exactOptional(),
      read_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
        )
        .exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deleted: z.stringbool().exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      author: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdCollections = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/collections',
    tags: ['Series'],
    summary: "List series' collections",
  })
  .input(z.object({ seriesId: z.string() }))
  .output(z.array(CollectionDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/file',
    tags: ['Series'],
    summary: 'Download series',
    description: 'Download the whole series as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(z.object({ seriesId: z.string() }))
  .output(StreamingResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SeriesSeriesIdFile = os
  .route({
    method: 'DELETE',
    path: '/api/v1/series/{seriesId}/file',
    tags: ['Series'],
    summary: 'Delete series files',
    description: "Delete all of the series' books files on disk.\n\nRequired role: **ADMIN**",
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ seriesId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1SeriesSeriesIdMetadata = os
  .route({
    method: 'PATCH',
    path: '/api/v1/series/{seriesId}/metadata',
    tags: ['Series'],
    summary: 'Update series metadata',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesSeriesIdMetadataRefresh = os
  .route({
    method: 'POST',
    path: '/api/v1/series/{seriesId}/metadata/refresh',
    tags: ['Series'],
    summary: 'Refresh series metadata',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ seriesId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesSeriesIdReadProgress = os
  .route({
    method: 'POST',
    path: '/api/v1/series/{seriesId}/read-progress',
    tags: ['Series'],
    summary: 'Mark series as read',
    description: 'Mark all book for series as read',
    successStatus: 204,
  })
  .input(z.object({ seriesId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SeriesSeriesIdReadProgress = os
  .route({
    method: 'DELETE',
    path: '/api/v1/series/{seriesId}/read-progress',
    tags: ['Series'],
    summary: 'Mark series as unread',
    description: 'Mark all book for series as unread',
    successStatus: 204,
  })
  .input(z.object({ seriesId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnail',
    tags: ['Series Poster'],
    summary: "Get series' poster image",
  })
  .input(z.object({ seriesId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnails',
    tags: ['Series Poster'],
    summary: 'List series posters',
  })
  .input(z.object({ seriesId: z.string() }))
  .output(z.array(ThumbnailSeriesDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesSeriesIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/series/{seriesId}/thumbnails',
    tags: ['Series Poster'],
    summary: 'Add series poster',
    description: 'Required role: **ADMIN**',
  })
  .input(z.object({ seriesId: z.string(), selected: z.stringbool().exactOptional() }))
  .output(ThumbnailSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}',
    tags: ['Series Poster'],
    summary: 'Get series poster image',
  })
  .input(z.object({ seriesId: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SeriesSeriesIdThumbnailsThumbnailId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}',
    tags: ['Series Poster'],
    summary: 'Delete series poster',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ seriesId: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelected = os
  .route({
    method: 'PUT',
    path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}/selected',
    tags: ['Series Poster'],
    summary: 'Mark series poster as selected',
    description: 'Required role: **ADMIN**',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(z.object({ seriesId: z.string(), thumbnailId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Settings = os
  .route({
    method: 'GET',
    path: '/api/v1/settings',
    tags: ['Server settings'],
    summary: 'Retrieve server settings',
  })
  .output(SettingsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1Settings = os
  .route({
    method: 'PATCH',
    path: '/api/v1/settings',
    tags: ['Server settings'],
    summary: 'Update server settings',
    description: "You can omit fields you don't want to update\n\nRequired role: **ADMIN**",
    successStatus: 204,
  })
  .input(SettingsUpdateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SharingLabels = os
  .route({
    method: 'GET',
    path: '/api/v1/sharing-labels',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List sharing labels',
    description: 'Use GET /v2/sharing-labels instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SyncpointsMe = os
  .route({
    method: 'DELETE',
    path: '/api/v1/syncpoints/me',
    tags: ['Sync points'],
    summary: 'Delete all sync points',
    description:
      'If an API Key ID is passed, deletes only the sync points associated with that API Key. Deleting sync points will allow a Kobo to sync from scratch upon the next sync.',
    successStatus: 204,
  })
  .input(
    z.object({
      key_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tags = os
  .route({
    method: 'GET',
    path: '/api/v1/tags',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List tags',
    description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagsBook = os
  .route({
    method: 'GET',
    path: '/api/v1/tags/book',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List book tags',
    description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({
      series_id: z.string().exactOptional(),
      readlist_id: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagsSeries = os
  .route({
    method: 'GET',
    path: '/api/v1/tags/series',
    tags: ['Deprecated', 'Referential metadata'],
    summary: 'List series tags',
    description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
    deprecated: true,
  })
  .input(
    z.object({ library_id: z.string().exactOptional(), collection_id: z.string().exactOptional() }),
  )
  .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Tasks = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tasks',
    tags: ['Tasks'],
    summary: 'Clear task queue',
    description: 'Cancel all tasks queued\n\nRequired role: **ADMIN**',
  })
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TransientBooks = os
  .route({
    method: 'POST',
    path: '/api/v1/transient-books',
    tags: ['Import'],
    summary: 'Scan folder for transient books',
    description: 'Scan provided folder for transient books.\n\nRequired role: **ADMIN**',
  })
  .input(ScanRequestDtoSchema)
  .output(z.array(TransientBookDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TransientBooksIdAnalyze = os
  .route({
    method: 'POST',
    path: '/api/v1/transient-books/{id}/analyze',
    tags: ['Import'],
    summary: 'Analyze transient book',
    description: 'Required role: **ADMIN**',
  })
  .input(z.object({ id: z.string() }))
  .output(TransientBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TransientBooksIdPagesPageNumber = os
  .route({
    method: 'GET',
    path: '/api/v1/transient-books/{id}/pages/{pageNumber}',
    tags: ['Import'],
    summary: 'Get transient book page',
    description: 'Required role: **ADMIN**',
  })
  .input(
    z.object({
      id: z.string(),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AgeRatings = os
  .route({
    method: 'GET',
    path: '/api/v2/age-ratings',
    tags: ['Referential metadata'],
    summary: 'List age ratings',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageIntegerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Authors = os
  .route({
    method: 'GET',
    path: '/api/v2/authors',
    tags: ['Referential metadata'],
    summary: 'List authors',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      role: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      series_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      readlist_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageAuthorDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorsNames = os
  .route({
    method: 'GET',
    path: '/api/v2/authors/names',
    tags: ['Referential metadata'],
    summary: 'List authors names',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      role: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      series_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      readlist_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuthorsRoles = os
  .route({
    method: 'GET',
    path: '/api/v2/authors/roles',
    tags: ['Referential metadata'],
    summary: 'List authors roles',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      series_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      readlist_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Genres = os
  .route({
    method: 'GET',
    path: '/api/v2/genres',
    tags: ['Referential metadata'],
    summary: 'List genres',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Languages = os
  .route({
    method: 'GET',
    path: '/api/v2/languages',
    tags: ['Referential metadata'],
    summary: 'List languages',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Publishers = os
  .route({
    method: 'GET',
    path: '/api/v2/publishers',
    tags: ['Referential metadata'],
    summary: 'List publishers',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SeriesReleaseYears = os
  .route({
    method: 'GET',
    path: '/api/v2/series/release-years',
    tags: ['Referential metadata'],
    summary: 'List series release years',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SeriesSeriesIdReadProgressTachiyomi = os
  .route({
    method: 'GET',
    path: '/api/v2/series/{seriesId}/read-progress/tachiyomi',
    tags: ['Mihon'],
    summary: 'Get series read progress (Mihon)',
    description: 'Mihon specific, due to how read progress is handled in Mihon.',
  })
  .input(z.object({ seriesId: z.string() }))
  .output(TachiyomiReadProgressV2DtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SeriesSeriesIdReadProgressTachiyomi = os
  .route({
    method: 'PUT',
    path: '/api/v2/series/{seriesId}/read-progress/tachiyomi',
    tags: ['Mihon'],
    summary: 'Update series read progress (Mihon)',
    description: 'Mihon specific, due to how read progress is handled in Mihon.',
    successStatus: 204,
  })
  .input(z.object({ seriesId: z.string(), lastBookNumberSortRead: z.float32() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SharingLabels = os
  .route({
    method: 'GET',
    path: '/api/v2/sharing-labels',
    tags: ['Referential metadata'],
    summary: 'List sharing labels',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Tags = os
  .route({
    method: 'GET',
    path: '/api/v2/tags',
    tags: ['Referential metadata'],
    summary: 'List tags',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      series_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      readlist_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      include: z.enum(['SERIES', 'BOOK', 'BOTH']).exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Users = os
  .route({
    method: 'GET',
    path: '/api/v2/users',
    tags: ['Users'],
    summary: 'List users',
    description: 'Required role: **ADMIN**',
  })
  .output(z.array(UserDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Users = os
  .route({
    method: 'POST',
    path: '/api/v2/users',
    tags: ['Users'],
    summary: 'Create user',
    description: 'Required role: **ADMIN**',
    successStatus: 201,
  })
  .input(UserCreationDtoSchema)
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersAuthenticationActivity = os
  .route({
    method: 'GET',
    path: '/api/v2/users/authentication-activity',
    tags: ['Users'],
    summary: 'Retrieve authentication activity',
    description: 'Required role: **ADMIN**',
  })
  .input(
    z.object({
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageAuthenticationActivityDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMe = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me',
    tags: ['Current user'],
    summary: 'Retrieve current user',
  })
  .input(z.object({ 'remember-me': z.stringbool().exactOptional() }))
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeApiKeys = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/api-keys',
    tags: ['API Keys'],
    summary: 'Retrieve API keys',
  })
  .output(z.array(ApiKeyDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersMeApiKeys = os
  .route({
    method: 'POST',
    path: '/api/v2/users/me/api-keys',
    tags: ['API Keys'],
    summary: 'Create API key',
  })
  .input(ApiKeyRequestDtoSchema)
  .output(ApiKeyDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersMeApiKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/me/api-keys/{keyId}',
    tags: ['API Keys'],
    summary: 'Delete API key',
    successStatus: 204,
  })
  .input(z.object({ keyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeAuthenticationActivity = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/authentication-activity',
    tags: ['Current user'],
    summary: 'Retrieve authentication activity for the current user',
  })
  .input(
    z.object({
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PageAuthenticationActivityDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2UsersMePassword = os
  .route({
    method: 'PATCH',
    path: '/api/v2/users/me/password',
    tags: ['Current user'],
    summary: "Update current user's password",
    successStatus: 204,
  })
  .input(PasswordUpdateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{id}',
    tags: ['Users'],
    summary: 'Delete user',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2UsersId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/users/{id}',
    tags: ['Users'],
    summary: 'Update user',
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersIdAuthenticationActivityLatest = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{id}/authentication-activity/latest',
    tags: ['Users'],
    summary: 'Retrieve latest authentication activity for a user',
    description: 'Required role: **ADMIN**',
  })
  .input(z.object({ id: z.string(), apikey_id: z.string().exactOptional() }))
  .output(AuthenticationActivityDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2UsersIdPassword = os
  .route({
    method: 'PATCH',
    path: '/api/v2/users/{id}/password',
    tags: ['Users'],
    summary: "Update user's password",
    description: 'Required role: **ADMIN**',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), password: z.string().min(1) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotableEntities = os
  .route({
    method: 'GET',
    path: '/api/v3/notable-entities',
    tags: ['Referential metadata'],
    summary: 'List notable entities',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      kind: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      series_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      readlist_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageResponseNotableEntityDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotableEntitiesKinds = os
  .route({
    method: 'GET',
    path: '/api/v3/notable-entities/kinds',
    tags: ['Referential metadata'],
    summary: 'List notable entities kinds',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      series_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      readlist_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageResponseStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotableEntitiesNames = os
  .route({
    method: 'GET',
    path: '/api/v3/notable-entities/names',
    tags: ['Referential metadata'],
    summary: 'List notable entities names',
    description: 'Can be filtered by various criteria',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      kind: z.string().exactOptional(),
      library_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      series_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      readlist_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      unpaged: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PageResponseStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
