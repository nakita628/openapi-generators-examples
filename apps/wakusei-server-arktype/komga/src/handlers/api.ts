import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('string'),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
  .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
    type({
      'search?': type('string'),
      'library_id?': type('string'),
      'collection_id?': type('string'),
      'series_id?': type('string'),
    }),
  )
  .output(type(AuthorDtoSchema).array())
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
  .input(type({ 'search?': type('string') }))
  .output(type('string[]'))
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
  .output(type('string[]'))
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'media_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'released_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PageBookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BooksList = os
  .route({ method: 'POST', path: '/api/v1/books/list', tags: ['Books'], summary: 'List books' })
  .input(
    type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'condition?': SearchConditionBookSchema,
      'fullTextSearch?': type('string'),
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
    type({ '[string]': BookMetadataUpdateDtoSchema }).describe(
      "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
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
    type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'for_bigger_result_only?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .input(type({ bookId: type('string') }))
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
  .input(type({ bookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/file',
    tags: ['Books'],
    summary: 'Download book file',
    description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(type({ bookId: type('string') }))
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
  .input(type({ bookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/file/*',
    tags: ['Books'],
    summary: 'Download book file',
    description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(type({ bookId: type('string') }))
  .output(StreamingResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifest = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest",
  })
  .input(type({ bookId: type('string') }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestDivina = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/divina',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (DiViNa)",
  })
  .input(type({ bookId: type('string') }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestEpub = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/epub',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (Epub)",
  })
  .input(type({ bookId: type('string') }))
  .output(WPPublicationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdManifestPdf = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/manifest/pdf',
    tags: ['WebPub Manifest'],
    summary: "Get book's WebPub manifest (PDF)",
  })
  .input(type({ bookId: type('string') }))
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
    type({
      bookId: type('string'),
      'authors?': type(AuthorUpdateDtoSchema).array(),
      'authorsLock?': type('boolean'),
      'isbn?': type('string'),
      'isbnLock?': type('boolean'),
      'links?': type(WebLinkUpdateDtoSchema).array(),
      'linksLock?': type('boolean'),
      'notableEntities?': type(NotableEntityUpdateDtoSchema).array(),
      'notableEntitiesLock?': type('boolean'),
      'number?': type('string'),
      'numberLock?': type('boolean'),
      'numberSort?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'numberSortLock?': type('boolean'),
      'releaseDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'releaseDateLock?': type('boolean'),
      'summary?': type('string'),
      'summaryLock?': type('boolean'),
      'tags?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tagsLock?': type('boolean'),
      'title?': type('string'),
      'titleLock?': type('boolean'),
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
  .input(type({ bookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdNext = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/next',
    tags: ['Books'],
    summary: 'Get next book in series',
  })
  .input(type({ bookId: type('string') }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPages = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/pages',
    tags: ['Book Pages'],
    summary: 'List book pages',
  })
  .input(type({ bookId: type('string') }))
  .output(type(PageDtoSchema).array())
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
    type({
      bookId: type('string'),
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'convert?': type("'jpeg' | 'png'"),
      'zero_based?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contentNegotiation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      bookId: type('string'),
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string'))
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
    type({
      bookId: type('string'),
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ bookId: type('string') }))
  .output(R2PositionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdPrevious = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/previous',
    tags: ['Books'],
    summary: 'Get previous book in series',
  })
  .input(type({ bookId: type('string') }))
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
  .input(type({ bookId: type('string') }))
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
    type({
      bookId: type('string'),
      device: R2DeviceSchema,
      locator: R2LocatorSchema,
      modified: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ bookId: type('string') }))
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
    type({
      bookId: type('string'),
      'completed?': type('boolean'),
      'page?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ bookId: type('string') }))
  .output(type(ReadListDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdResourceResource = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/resource/{resource}',
    tags: ['WebPub Manifest'],
    summary: 'Get Epub resource',
    description: 'Return a resource from within an Epub book.',
  })
  .input(type({ bookId: type('string'), resource: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnail',
    tags: ['Book Poster'],
    summary: "Get book's poster image",
  })
  .input(type({ bookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BooksBookIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/books/{bookId}/thumbnails',
    tags: ['Book Poster'],
    summary: 'List book posters',
  })
  .input(type({ bookId: type('string') }))
  .output(type(ThumbnailBookDtoSchema).array())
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
    type({
      bookId: type('string'),
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ bookId: type('string'), thumbnailId: type('string') }))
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
  .input(type({ bookId: type('string'), thumbnailId: type('string') }))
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
  .input(type({ bookId: type('string'), thumbnailId: type('string') }))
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
  .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
  .input(type({ '[string]': ClientSettingGlobalUpdateDtoSchema }))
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
  .output(type({ '[string]': ClientSettingDtoSchema }))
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
  .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
  .input(type({ '[string]': ClientSettingUserUpdateDtoSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientSettingsUserList = os
  .route({
    method: 'GET',
    path: '/api/v1/client-settings/user/list',
    tags: ['Client settings'],
    summary: 'Retrieve user client settings',
  })
  .output(type({ '[string]': ClientSettingDtoSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Collections = os
  .route({
    method: 'GET',
    path: '/api/v1/collections',
    tags: ['Collections'],
    summary: 'List collections',
  })
  .input(
    type({
      'search?': type('string'),
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'name?': type('string'),
      'ordered?': type('boolean'),
      'seriesIds?': type('string[]'),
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
    type({
      id: type('string'),
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'publisher?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'age_rating?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'release_year?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'complete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id}/thumbnails',
    tags: ['Collection Poster'],
    summary: "List collection's posters",
  })
  .input(type({ id: type('string') }))
  .output(type(ThumbnailSeriesCollectionDtoSchema).array())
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
    type({
      id: type('string'),
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: type('string'), thumbnailId: type('string') }))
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
  .input(type({ id: type('string'), thumbnailId: type('string') }))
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
  .input(type({ id: type('string'), thumbnailId: type('string') }))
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
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
  .input(type({ fontFamily: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FontsResourceFontFamilyFontFile = os
  .route({
    method: 'GET',
    path: '/api/v1/fonts/resource/{fontFamily}/{fontFile}',
    tags: ['Fonts'],
    summary: 'Download font file',
  })
  .input(type({ fontFamily: type('string'), fontFile: type('string') }))
  .output(type('File'))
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('string'),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('string'),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Libraries = os
  .route({
    method: 'GET',
    path: '/api/v1/libraries',
    tags: ['Libraries'],
    summary: 'List all libraries',
    description: "The libraries are filtered based on the current user's permissions",
  })
  .output(type(LibraryDtoSchema).array())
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
  .input(type({ libraryId: type('string') }))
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
    type({
      libraryId: type('string'),
      'analyzeDimensions?': type('boolean'),
      'convertToCbz?': type('boolean'),
      'emptyTrashAfterScan?': type('boolean'),
      'hashFiles?': type('boolean'),
      'hashKoreader?': type('boolean'),
      'hashPages?': type('boolean'),
      'importBarcodeIsbn?': type('boolean'),
      'importComicInfoBook?': type('boolean'),
      'importComicInfoCollection?': type('boolean'),
      'importComicInfoReadList?': type('boolean'),
      'importComicInfoSeries?': type('boolean'),
      'importComicInfoSeriesAppendVolume?': type('boolean'),
      'importEpubBook?': type('boolean'),
      'importEpubSeries?': type('boolean'),
      'importLocalArtwork?': type('boolean'),
      'importMylarSeries?': type('boolean'),
      'name?': type('string'),
      'oneshotsDirectory?': type('string'),
      'repairExtensions?': type('boolean'),
      'root?': type('string'),
      'scanCbx?': type('boolean'),
      'scanDirectoryExclusions?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'scanEpub?': type('boolean'),
      'scanForceModifiedTime?': type('boolean'),
      'scanInterval?': type(
        "'DISABLED' | 'HOURLY' | 'EVERY_6H' | 'EVERY_12H' | 'DAILY' | 'WEEKLY'",
      ),
      'scanOnStartup?': type('boolean'),
      'scanPdf?': type('boolean'),
      'seriesCover?': type("'FIRST' | 'FIRST_UNREAD_OR_FIRST' | 'FIRST_UNREAD_OR_LAST' | 'LAST'"),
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
  .input(type({ libraryId: type('string') }))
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
    type({
      libraryId: type('string'),
      'analyzeDimensions?': type('boolean'),
      'convertToCbz?': type('boolean'),
      'emptyTrashAfterScan?': type('boolean'),
      'hashFiles?': type('boolean'),
      'hashKoreader?': type('boolean'),
      'hashPages?': type('boolean'),
      'importBarcodeIsbn?': type('boolean'),
      'importComicInfoBook?': type('boolean'),
      'importComicInfoCollection?': type('boolean'),
      'importComicInfoReadList?': type('boolean'),
      'importComicInfoSeries?': type('boolean'),
      'importComicInfoSeriesAppendVolume?': type('boolean'),
      'importEpubBook?': type('boolean'),
      'importEpubSeries?': type('boolean'),
      'importLocalArtwork?': type('boolean'),
      'importMylarSeries?': type('boolean'),
      'name?': type('string'),
      'oneshotsDirectory?': type('string'),
      'repairExtensions?': type('boolean'),
      'root?': type('string'),
      'scanCbx?': type('boolean'),
      'scanDirectoryExclusions?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'scanEpub?': type('boolean'),
      'scanForceModifiedTime?': type('boolean'),
      'scanInterval?': type(
        "'DISABLED' | 'HOURLY' | 'EVERY_6H' | 'EVERY_12H' | 'DAILY' | 'WEEKLY'",
      ),
      'scanOnStartup?': type('boolean'),
      'scanPdf?': type('boolean'),
      'seriesCover?': type("'FIRST' | 'FIRST_UNREAD_OR_FIRST' | 'FIRST_UNREAD_OR_LAST' | 'LAST'"),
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
  .input(type({ libraryId: type('string') }))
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
  .input(type({ libraryId: type('string') }))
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
  .input(type({ libraryId: type('string') }))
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
    type({
      libraryId: type('string'),
      'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(type(OAuth2ClientDtoSchema).array())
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
    type({
      'action?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'DELETE_AUTO' | 'DELETE_MANUAL' | 'IGNORE'").array(),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      pageHash: type('string'),
      'resize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      pageHash: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ pageHash: type('string') }))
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
    type({
      pageHash: type('string'),
      bookId: type('string'),
      fileName: type('string'),
      fileSize: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mediaType: type('string'),
      pageNumber: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      url: type('string'),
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
  .input(type({ pageHash: type('string') }))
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('string'),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Readlists = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists',
    tags: ['Readlists'],
    summary: 'List readlists',
  })
  .input(
    type({
      'search?': type('string'),
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'bookIds?': type('string[]'),
      'name?': type('string'),
      'ordered?': type('boolean'),
      'summary?': type('string'),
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
    type({
      id: type('string'),
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'media_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
      ),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ id: type('string'), bookId: type('string') }))
  .output(BookDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdBooksBookIdPrevious = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/books/{bookId}/previous',
    tags: ['Readlist Books'],
    summary: 'Get previous book in readlist',
  })
  .input(type({ id: type('string'), bookId: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      lastBookRead: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ReadlistsIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/readlists/{id}/thumbnails',
    tags: ['Readlist Poster'],
    summary: "List readlist's posters",
  })
  .input(type({ id: type('string') }))
  .output(type(ThumbnailReadListDtoSchema).array())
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
    type({
      id: type('string'),
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: type('string'), thumbnailId: type('string') }))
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
  .input(type({ id: type('string'), thumbnailId: type('string') }))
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
  .input(type({ id: type('string'), thumbnailId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Releases = os
  .route({
    method: 'GET',
    path: '/api/v1/releases',
    tags: ['Releases'],
    summary: 'List releases',
    description: 'Required role: **ADMIN**',
  })
  .output(type(ReleaseDtoSchema).array())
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'collection_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'publisher?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'age_rating?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'release_year?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sharing_label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'complete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_regex?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'collection_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'publisher?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'language?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'age_rating?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'release_year?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sharing_label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'complete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_regex?': type('string'),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(GroupCountDtoSchema).array())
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
    type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PageSeriesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SeriesList = os
  .route({ method: 'POST', path: '/api/v1/series/list', tags: ['Series'], summary: 'List series' })
  .input(
    type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'condition?': SearchConditionSeriesSchema,
      'fullTextSearch?': type('string'),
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
  .output(type(GroupCountDtoSchema).array())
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
    type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('string'),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
    type({
      'library_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'oneshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ seriesId: type('string') }))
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
  .input(type({ seriesId: type('string') }))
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
    type({
      seriesId: type('string'),
      'media_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNKNOWN' | 'ERROR' | 'READY' | 'UNSUPPORTED' | 'OUTDATED'").array(),
      ),
      'read_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'UNREAD' | 'READ' | 'IN_PROGRESS'").array(),
      ),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'author?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ seriesId: type('string') }))
  .output(type(CollectionDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdFile = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/file',
    tags: ['Series'],
    summary: 'Download series',
    description: 'Download the whole series as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
  })
  .input(type({ seriesId: type('string') }))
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
  .input(type({ seriesId: type('string') }))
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
    type({
      seriesId: type('string'),
      'ageRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ageRatingLock?': type('boolean'),
      'alternateTitles?': type(AlternateTitleUpdateDtoSchema).array(),
      'alternateTitlesLock?': type('boolean'),
      'genres?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'genresLock?': type('boolean'),
      'language?': type('string'),
      'languageLock?': type('boolean'),
      'links?': type(WebLinkUpdateDtoSchema).array(),
      'linksLock?': type('boolean'),
      'publisher?': type('string'),
      'publisherLock?': type('boolean'),
      'readingDirection?': type("'LEFT_TO_RIGHT' | 'RIGHT_TO_LEFT' | 'VERTICAL' | 'WEBTOON'"),
      'readingDirectionLock?': type('boolean'),
      'sharingLabels?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'sharingLabelsLock?': type('boolean'),
      'status?': type("'ENDED' | 'ONGOING' | 'ABANDONED' | 'HIATUS'"),
      'statusLock?': type('boolean'),
      'summary?': type('string'),
      'summaryLock?': type('boolean'),
      'tags?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tagsLock?': type('boolean'),
      'title?': type('string'),
      'titleLock?': type('boolean'),
      'titleSort?': type('string'),
      'titleSortLock?': type('boolean'),
      'totalBookCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'totalBookCountLock?': type('boolean'),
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
  .input(type({ seriesId: type('string') }))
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
  .input(type({ seriesId: type('string') }))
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
  .input(type({ seriesId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnail = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnail',
    tags: ['Series Poster'],
    summary: "Get series' poster image",
  })
  .input(type({ seriesId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SeriesSeriesIdThumbnails = os
  .route({
    method: 'GET',
    path: '/api/v1/series/{seriesId}/thumbnails',
    tags: ['Series Poster'],
    summary: 'List series posters',
  })
  .input(type({ seriesId: type('string') }))
  .output(type(ThumbnailSeriesDtoSchema).array())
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
    type({
      seriesId: type('string'),
      'selected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ seriesId: type('string'), thumbnailId: type('string') }))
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
  .input(type({ seriesId: type('string'), thumbnailId: type('string') }))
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
  .input(type({ seriesId: type('string'), thumbnailId: type('string') }))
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('string'),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
    type({
      'key_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('string'),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
    type({
      'series_id?': type('string'),
      'readlist_id?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    }),
  )
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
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
  .input(type({ 'library_id?': type('string'), 'collection_id?': type('string') }))
  .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Tasks = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tasks',
    tags: ['Tasks'],
    summary: 'Clear task queue',
    description: 'Cancel all tasks queued\n\nRequired role: **ADMIN**',
  })
  .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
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
  .output(type(TransientBookDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TransientBooksIdAnalyze = os
  .route({
    method: 'POST',
    path: '/api/v1/transient-books/{id}/analyze',
    tags: ['Import'],
    summary: 'Analyze transient book',
    description: 'Required role: **ADMIN**',
  })
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string'))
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'search?': type('string'),
      'role?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'search?': type('string'),
      'role?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ seriesId: type('string') }))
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
    type({
      seriesId: type('string'),
      lastBookNumberSortRead: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'search?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'include?': type("'SERIES' | 'BOOK' | 'BOTH'"),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .output(type(UserDtoSchema).array())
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
    type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'remember-me?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(type(ApiKeyDtoSchema).array())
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
  .input(type({ keyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeAuthenticationActivity = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/authentication-activity',
    tags: ['Current user'],
    summary: 'Retrieve authentication activity for the current user',
  })
  .input(
    type({
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'ageRestriction?': AgeRestrictionUpdateDtoSchema,
      'labelsAllow?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'labelsExclude?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'roles?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'sharedLibraries?': SharedLibrariesUpdateDtoSchema,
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
  .input(type({ id: type('string'), 'apikey_id?': type('string') }))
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
  .input(
    type({
      id: type('string'),
      password: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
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
    type({
      'search?': type('string'),
      'kind?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'search?': type('string'),
      'kind?': type('string'),
      'library_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'series_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'readlist_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'unpaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PageResponseStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
