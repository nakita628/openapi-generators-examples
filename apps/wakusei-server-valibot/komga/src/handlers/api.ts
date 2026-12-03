import { os } from '@orpc/server'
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      library_id: v.optional(v.string()),
      collection_id: v.optional(v.string()),
      series_id: v.optional(v.string()),
    }),
  )
  .output(v.array(AuthorDtoSchema))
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
  .input(v.object({ search: v.optional(v.optional(v.string(), '')) }))
  .output(v.array(v.string()))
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
  .output(v.array(v.string()))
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      media_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        ),
      ),
      read_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
        ),
      ),
      released_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksList = os
  .route({ method: 'POST', path: '/api/v1/books/list', tags: ['Books'], summary: 'List books' })
  .input(
    v.object({
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      condition: v.optional(SearchConditionBookSchema),
      fullTextSearch: v.optional(v.string()),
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
    v.pipe(
      v.record(v.string(), BookMetadataUpdateDtoSchema),
      v.description(
        "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
      ),
    ),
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      for_bigger_result_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookId = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}',
    tags: ['Books'],
    summary: 'Get book details',
  })
  .input(v.object({ bookId: v.string() }))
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
  .input(v.object({ bookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/file',
    tags: ['Books'],
    summary: 'Download book file',
    description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(v.object({ bookId: v.string() }))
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
  .input(v.object({ bookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/file/*',
    tags: ['Books'],
    summary: 'Download book file',
    description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(v.object({ bookId: v.string() }))
  .output(StreamingResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifest = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest",
  })
  .input(v.object({ bookId: v.string() }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestDivina = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/divina',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (DiViNa)",
  })
  .input(v.object({ bookId: v.string() }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestEpub = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/epub',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (Epub)",
  })
  .input(v.object({ bookId: v.string() }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestPdf = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/pdf',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (PDF)",
  })
  .input(v.object({ bookId: v.string() }))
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
  .input(v.object({ bookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdNext = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/next',
    tags: ['Books'],
    summary: 'Get next book in series',
  })
  .input(v.object({ bookId: v.string() }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPages = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/pages',
    tags: ['Book Pages'],
    summary: 'List book pages',
  })
  .input(v.object({ bookId: v.string() }))
  .output(v.array(PageDtoSchema))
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
    v.object({
      bookId: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      convert: v.optional(v.picklist(['jpeg', 'png'])),
      zero_based: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      contentNegotiation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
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
    v.object({
      bookId: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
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
    v.object({
      bookId: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
  .input(v.object({ bookId: v.string() }))
  .output(R2PositionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPrevious = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/previous',
    tags: ['Books'],
    summary: 'Get previous book in series',
  })
  .input(v.object({ bookId: v.string() }))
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
  .input(v.object({ bookId: v.string() }))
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
  .input(v.object({ bookId: v.string() }))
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
    v.object({
      bookId: v.string(),
      completed: v.optional(v.boolean()),
      page: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(v.object({ bookId: v.string() }))
  .output(v.array(ReadListDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdResourceResource = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/resource/{resource}',
    tags: ['WebPub Manifest'],
    summary: 'Get Epub resource',
    description: 'Return a resource from within an Epub book.',
  })
  .input(v.object({ bookId: v.string(), resource: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnail',
    tags: ['Book Poster'],
    summary: "Get book's poster image",
  })
  .input(v.object({ bookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnails',
    tags: ['Book Poster'],
    summary: 'List book posters',
  })
  .input(v.object({ bookId: v.string() }))
  .output(v.array(ThumbnailBookDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksBookIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/books/{bookId}/thumbnails',
    tags: ['Book Poster'],
    summary: 'Add book poster',
    description: 'Required role: **ADMIN**',
  })
  .input(
    v.object({
      bookId: v.string(),
      selected: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ThumbnailBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}',
    tags: ['Book Poster'],
    summary: 'Get book poster image',
  })
  .input(v.object({ bookId: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ bookId: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ bookId: v.string(), thumbnailId: v.string() }))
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
  .input(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.record(v.string(), ClientSettingGlobalUpdateDtoSchema))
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
  .output(v.record(v.string(), ClientSettingDtoSchema))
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
  .input(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.record(v.string(), ClientSettingUserUpdateDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientSettingsUserList = os
  .route({
    method: 'GET',
    path: '/api/v1/client-settings/user/list',
    tags: ['Client settings'],
    summary: 'Retrieve user client settings',
  })
  .output(v.record(v.string(), ClientSettingDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Collections = os
  .route({
    method: 'GET',
    path: '/api/v1/collections',
    tags: ['Collections'],
    summary: 'List collections',
  })
  .input(
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      name: v.optional(v.string()),
      ordered: v.optional(v.boolean()),
      seriesIds: v.optional(v.array(v.string())),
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
    v.object({
      id: v.string(),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
        ),
      ),
      read_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
        ),
      ),
      publisher: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      genre: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      age_rating: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      release_year: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      complete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      author: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}/thumbnails',
    tags: ['Collection Poster'],
    summary: "List collection's posters",
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(ThumbnailSeriesCollectionDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CollectionsIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/collections/{id}/thumbnails',
    tags: ['Collection Poster'],
    summary: 'Add collection poster',
    description: 'Required role: **ADMIN**',
  })
  .input(
    v.object({
      id: v.string(),
      selected: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ThumbnailSeriesCollectionDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}',
    tags: ['Collection Poster'],
    summary: 'Get collection poster image',
  })
  .input(v.object({ id: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ id: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ id: v.string(), thumbnailId: v.string() }))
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
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.object({ fontFamily: v.string() }))
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FontsResourceFontFamilyFontFile = os
  .route({
    method: 'GET',
    path: '/api/v1/fonts/resource/{fontFamily}/{fontFile}',
    tags: ['Fonts'],
    summary: 'Download font file',
  })
  .input(v.object({ fontFamily: v.string(), fontFile: v.string() }))
  .output(v.file())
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Libraries = os
  .route({
    method: 'GET',
    path: '/api/v1/libraries',
    tags: ['Libraries'],
    summary: 'List all libraries',
    description: "The libraries are filtered based on the current user's permissions",
  })
  .output(v.array(LibraryDtoSchema))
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
  .input(v.object({ libraryId: v.string() }))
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
  .input(v.object({ libraryId: v.string() }))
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
  .input(v.object({ libraryId: v.string() }))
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
  .input(v.object({ libraryId: v.string() }))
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
  .input(v.object({ libraryId: v.string() }))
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
  .input(
    v.object({
      libraryId: v.string(),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
  .output(v.array(OAuth2ClientDtoSchema))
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
    v.object({
      action: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      pageHash: v.string(),
      resize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
    v.object({
      pageHash: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ pageHash: v.string() }))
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
      pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      url: v.string(),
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
  .input(v.object({ pageHash: v.string() }))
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Readlists = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists',
    tags: ['Readlists'],
    summary: 'List readlists',
  })
  .input(
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      bookIds: v.optional(v.array(v.string())),
      name: v.optional(v.string()),
      ordered: v.optional(v.boolean()),
      summary: v.optional(v.string()),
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
    v.object({
      id: v.string(),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      read_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      media_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      author: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ id: v.string(), bookId: v.string() }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdBooksBookIdPrevious = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/books/{bookId}/previous',
    tags: ['Readlist Books'],
    summary: 'Get previous book in readlist',
  })
  .input(v.object({ id: v.string(), bookId: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/thumbnail',
    tags: ['Readlist Poster'],
    summary: "Get readlist's poster image",
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/thumbnails',
    tags: ['Readlist Poster'],
    summary: "List readlist's posters",
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(ThumbnailReadListDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReadlistsIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/readlists/{id}/thumbnails',
    tags: ['Readlist Poster'],
    summary: 'Add readlist poster',
    description: 'Required role: **ADMIN**',
  })
  .input(
    v.object({
      id: v.string(),
      selected: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ThumbnailReadListDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}',
    tags: ['Readlist Poster'],
    summary: 'Get readlist poster image',
  })
  .input(v.object({ id: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ id: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ id: v.string(), thumbnailId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Releases = os
  .route({
    method: 'GET',
    path: '/api/v1/releases',
    tags: ['Releases'],
    summary: 'List releases',
    description: 'Required role: **ADMIN**',
  })
  .output(v.array(ReleaseDtoSchema))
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
        ),
      ),
      read_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
        ),
      ),
      publisher: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      genre: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      age_rating: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      release_year: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sharing_label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      complete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      oneshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search_regex: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      author: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
        ),
      ),
      read_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
        ),
      ),
      publisher: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      genre: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      age_rating: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      release_year: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sharing_label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      complete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      oneshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search_regex: v.optional(v.string()),
      author: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(GroupCountDtoSchema))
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      oneshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesList = os
  .route({ method: 'POST', path: '/api/v1/series/list', tags: ['Series'], summary: 'List series' })
  .input(
    v.object({
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      condition: v.optional(SearchConditionSeriesSchema),
      fullTextSearch: v.optional(v.string()),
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
  .output(v.array(GroupCountDtoSchema))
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      oneshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      oneshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ seriesId: v.string() }))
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
  .input(v.object({ seriesId: v.string() }))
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
    v.object({
      seriesId: v.string(),
      media_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
        ),
      ),
      read_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['UNREAD', 'READ', 'IN_PROGRESS'])),
        ),
      ),
      tag: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      author: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ seriesId: v.string() }))
  .output(v.array(CollectionDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/file',
    tags: ['Series'],
    summary: 'Download series',
    description: 'Download the whole series as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(v.object({ seriesId: v.string() }))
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
  .input(v.object({ seriesId: v.string() }))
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
  .input(v.object({ seriesId: v.string() }))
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
  .input(v.object({ seriesId: v.string() }))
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
  .input(v.object({ seriesId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnail',
    tags: ['Series Poster'],
    summary: "Get series' poster image",
  })
  .input(v.object({ seriesId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnails',
    tags: ['Series Poster'],
    summary: 'List series posters',
  })
  .input(v.object({ seriesId: v.string() }))
  .output(v.array(ThumbnailSeriesDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesSeriesIdThumbnails = os
  .route({
    method: 'POST',
    path: '/api/v1/series/{seriesId}/thumbnails',
    tags: ['Series Poster'],
    summary: 'Add series poster',
    description: 'Required role: **ADMIN**',
  })
  .input(
    v.object({
      seriesId: v.string(),
      selected: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ThumbnailSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}',
    tags: ['Series Poster'],
    summary: 'Get series poster image',
  })
  .input(v.object({ seriesId: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ seriesId: v.string(), thumbnailId: v.string() }))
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
  .input(v.object({ seriesId: v.string(), thumbnailId: v.string() }))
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
    v.object({
      key_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
    v.object({
      series_id: v.optional(v.string()),
      readlist_id: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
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
  .input(v.object({ library_id: v.optional(v.string()), collection_id: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Tasks = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tasks',
    tags: ['Tasks'],
    summary: 'Clear task queue',
    description: 'Cancel all tasks queued\n\nRequired role: **ADMIN**',
  })
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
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
  .output(v.array(TransientBookDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TransientBooksIdAnalyze = os
  .route({
    method: 'POST',
    path: '/api/v1/transient-books/{id}/analyze',
    tags: ['Import'],
    summary: 'Analyze transient book',
    description: 'Required role: **ADMIN**',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      role: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      series_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      readlist_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      role: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      series_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      readlist_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      series_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      readlist_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ seriesId: v.string() }))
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      series_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      readlist_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      include: v.optional(v.picklist(['SERIES', 'BOOK', 'BOTH'])),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .output(v.array(UserDtoSchema))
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
    v.object({
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(
    v.object({
      'remember-me': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeApiKeys = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/api-keys',
    tags: ['API Keys'],
    summary: 'Retrieve API keys',
  })
  .output(v.array(ApiKeyDtoSchema))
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
  .input(v.object({ keyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeAuthenticationActivity = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/authentication-activity',
    tags: ['Current user'],
    summary: 'Retrieve authentication activity for the current user',
  })
  .input(
    v.object({
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersIdAuthenticationActivityLatest = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{id}/authentication-activity/latest',
    tags: ['Users'],
    summary: 'Retrieve latest authentication activity for a user',
    description: 'Required role: **ADMIN**',
  })
  .input(v.object({ id: v.string(), apikey_id: v.optional(v.string()) }))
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
  .input(v.object({ id: v.string(), password: v.pipe(v.string(), v.minCodePoints(1)) }))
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
    v.object({
      search: v.optional(v.string()),
      kind: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      series_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      readlist_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      series_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      readlist_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      kind: v.optional(v.string()),
      library_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      series_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      readlist_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      unpaged: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PageResponseStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
