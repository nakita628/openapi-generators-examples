import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getActuatorInfo: oc
    .route({
      method: 'GET',
      path: '/actuator/info',
      tags: ['Management'],
      summary: 'Get server information',
      description: 'Required role: **ADMIN**',
    })
    .output(type('unknown')),
  getApiLogout: oc.route({
    method: 'GET',
    path: '/api/logout',
    tags: ['User session'],
    summary: 'Logout',
    description: 'Invalidates the current session and clean up any remember-me authentication.',
    successStatus: 204,
  }),
  postApiLogout: oc.route({
    method: 'POST',
    path: '/api/logout',
    tags: ['User session'],
    summary: 'Logout',
    description: 'Invalidates the current session and clean up any remember-me authentication.',
    successStatus: 204,
  }),
  getApiV1AgeRatings: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1Announcements: oc
    .route({
      method: 'GET',
      path: '/api/v1/announcements',
      tags: ['Announcements'],
      summary: 'Retrieve announcements',
      description: 'Required role: **ADMIN**',
    })
    .output(JsonFeedDtoSchema),
  putApiV1Announcements: oc
    .route({
      method: 'PUT',
      path: '/api/v1/announcements',
      tags: ['Announcements'],
      summary: 'Mark announcements as read',
      description: 'Required role: **ADMIN**',
      successStatus: 204,
    })
    .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1Authors: oc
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
    .output(type(AuthorDtoSchema).array()),
  getApiV1AuthorsNames: oc
    .route({
      method: 'GET',
      path: '/api/v1/authors/names',
      tags: ['Deprecated', 'Referential metadata'],
      summary: "List authors' names",
      description: 'Use GET /v2/authors/names instead. Deprecated since 1.26.0',
      deprecated: true,
    })
    .input(type({ 'search?': type('string') }))
    .output(type('string[]')),
  getApiV1AuthorsRoles: oc
    .route({
      method: 'GET',
      path: '/api/v1/authors/roles',
      tags: ['Deprecated', 'Referential metadata'],
      summary: "List authors' roles",
      description: 'Use GET /v2/authors/roles instead. Deprecated since 1.26.0',
      deprecated: true,
    })
    .output(type('string[]')),
  getApiV1Books: oc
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
    .output(PageBookDtoSchema),
  getApiV1BooksDuplicates: oc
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
    .output(PageBookDtoSchema),
  postApiV1BooksImport: oc
    .route({
      method: 'POST',
      path: '/api/v1/books/import',
      tags: ['Import'],
      summary: 'Import books',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(BookImportBatchDtoSchema),
  getApiV1BooksLatest: oc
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
    .output(PageBookDtoSchema),
  postApiV1BooksList: oc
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
    .output(PageBookDtoSchema),
  patchApiV1BooksMetadata: oc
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
    ),
  getApiV1BooksOndeck: oc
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
    .output(PageBookDtoSchema),
  putApiV1BooksThumbnails: oc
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
    ),
  getApiV1BooksBookId: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}',
      tags: ['Books'],
      summary: 'Get book details',
    })
    .input(type({ bookId: type('string') }))
    .output(BookDtoSchema),
  postApiV1BooksBookIdAnalyze: oc
    .route({
      method: 'POST',
      path: '/api/v1/books/{bookId}/analyze',
      tags: ['Books'],
      summary: 'Analyze book',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ bookId: type('string') })),
  getApiV1BooksBookIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/file',
      tags: ['Books'],
      summary: 'Download book file',
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(type({ bookId: type('string') }))
    .output(StreamingResponseBodySchema),
  deleteApiV1BooksBookIdFile: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/books/{bookId}/file',
      tags: ['Books'],
      summary: 'Delete book file',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ bookId: type('string') })),
  getApiV1BooksBookIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/file/*',
      tags: ['Books'],
      summary: 'Download book file',
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(type({ bookId: type('string') }))
    .output(StreamingResponseBodySchema),
  getApiV1BooksBookIdManifest: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest",
    })
    .input(type({ bookId: type('string') }))
    .output(WPPublicationDtoSchema),
  getApiV1BooksBookIdManifestDivina: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest/divina',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (DiViNa)",
    })
    .input(type({ bookId: type('string') }))
    .output(WPPublicationDtoSchema),
  getApiV1BooksBookIdManifestEpub: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest/epub',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (Epub)",
    })
    .input(type({ bookId: type('string') }))
    .output(WPPublicationDtoSchema),
  getApiV1BooksBookIdManifestPdf: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest/pdf',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (PDF)",
    })
    .input(type({ bookId: type('string') }))
    .output(WPPublicationDtoSchema),
  patchApiV1BooksBookIdMetadata: oc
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
    ),
  postApiV1BooksBookIdMetadataRefresh: oc
    .route({
      method: 'POST',
      path: '/api/v1/books/{bookId}/metadata/refresh',
      tags: ['Books'],
      summary: 'Refresh book metadata',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ bookId: type('string') })),
  getApiV1BooksBookIdNext: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/next',
      tags: ['Books'],
      summary: 'Get next book in series',
    })
    .input(type({ bookId: type('string') }))
    .output(BookDtoSchema),
  getApiV1BooksBookIdPages: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/pages',
      tags: ['Book Pages'],
      summary: 'List book pages',
    })
    .input(type({ bookId: type('string') }))
    .output(type(PageDtoSchema).array()),
  getApiV1BooksBookIdPagesPageNumber: oc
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
        'zero_based?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'contentNegotiation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getApiV1BooksBookIdPagesPageNumberRaw: oc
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
    .output(type('string')),
  getApiV1BooksBookIdPagesPageNumberThumbnail: oc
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
    ),
  getApiV1BooksBookIdPositions: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/positions',
      tags: ['WebPub Manifest'],
      summary: "List book's positions",
      description:
        'The Positions API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
    })
    .input(type({ bookId: type('string') }))
    .output(R2PositionsSchema),
  getApiV1BooksBookIdPrevious: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/previous',
      tags: ['Books'],
      summary: 'Get previous book in series',
    })
    .input(type({ bookId: type('string') }))
    .output(BookDtoSchema),
  getApiV1BooksBookIdProgression: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/progression',
      tags: ['WebPub Manifest'],
      summary: 'Get book progression',
      description:
        'The Progression API is a proposed standard for OPDS 2 and Readium. It is used by the Epub Reader.',
    })
    .input(type({ bookId: type('string') }))
    .output(R2ProgressionSchema),
  putApiV1BooksBookIdProgression: oc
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
    ),
  deleteApiV1BooksBookIdReadProgress: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/books/{bookId}/read-progress',
      tags: ['Books'],
      summary: 'Mark book as unread',
      description: 'Mark book as unread',
      successStatus: 204,
    })
    .input(type({ bookId: type('string') })),
  patchApiV1BooksBookIdReadProgress: oc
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
    ),
  getApiV1BooksBookIdReadlists: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/readlists',
      tags: ['Books'],
      summary: "List book's readlists",
    })
    .input(type({ bookId: type('string') }))
    .output(type(ReadListDtoSchema).array()),
  getApiV1BooksBookIdResourceResource: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/resource/{resource}',
      tags: ['WebPub Manifest'],
      summary: 'Get Epub resource',
      description: 'Return a resource from within an Epub book.',
    })
    .input(type({ bookId: type('string'), resource: type('string') }))
    .output(type('string')),
  getApiV1BooksBookIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/thumbnail',
      tags: ['Book Poster'],
      summary: "Get book's poster image",
    })
    .input(type({ bookId: type('string') })),
  getApiV1BooksBookIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/thumbnails',
      tags: ['Book Poster'],
      summary: 'List book posters',
    })
    .input(type({ bookId: type('string') }))
    .output(type(ThumbnailBookDtoSchema).array()),
  postApiV1BooksBookIdThumbnails: oc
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
    .output(ThumbnailBookDtoSchema),
  getApiV1BooksBookIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}',
      tags: ['Book Poster'],
      summary: 'Get book poster image',
    })
    .input(type({ bookId: type('string'), thumbnailId: type('string') })),
  deleteApiV1BooksBookIdThumbnailsThumbnailId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}',
      tags: ['Book Poster'],
      summary: 'Delete book poster',
      description: 'Only uploaded posters can be deleted.\n\nRequired role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ bookId: type('string'), thumbnailId: type('string') })),
  putApiV1BooksBookIdThumbnailsThumbnailIdSelected: oc
    .route({
      method: 'PUT',
      path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}/selected',
      tags: ['Book Poster'],
      summary: 'Mark book poster as selected',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ bookId: type('string'), thumbnailId: type('string') })),
  getApiV1Claim: oc
    .route({
      method: 'GET',
      path: '/api/v1/claim',
      tags: ['Claim'],
      summary: 'Retrieve claim status',
      description: 'Check whether this server has already been claimed.',
    })
    .output(ClaimStatusSchema),
  postApiV1Claim: oc
    .route({
      method: 'POST',
      path: '/api/v1/claim',
      tags: ['Claim'],
      summary: 'Claim server',
      description: 'Creates an admin user with the provided credentials.',
    })
    .output(UserDtoSchema),
  deleteApiV1ClientSettingsGlobal: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/client-settings/global',
      tags: ['Client settings'],
      summary: 'Delete global settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
      successStatus: 204,
    })
    .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  patchApiV1ClientSettingsGlobal: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/client-settings/global',
      tags: ['Client settings'],
      summary: 'Save global settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'\n\nRequired role: **ADMIN**",
      successStatus: 204,
    })
    .input(type({ '[string]': ClientSettingGlobalUpdateDtoSchema })),
  getApiV1ClientSettingsGlobalList: oc
    .route({
      method: 'GET',
      path: '/api/v1/client-settings/global/list',
      tags: ['Client settings'],
      summary: 'Retrieve global client settings',
      description:
        "For unauthenticated users, only settings with 'allowUnauthorized=true' will be returned.",
    })
    .output(type({ '[string]': ClientSettingDtoSchema })),
  deleteApiV1ClientSettingsUser: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/client-settings/user',
      tags: ['Client settings'],
      summary: 'Delete user settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
      successStatus: 204,
    })
    .input(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  patchApiV1ClientSettingsUser: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/client-settings/user',
      tags: ['Client settings'],
      summary: 'Save user settings',
      description:
        "Setting key should be a valid lowercase namespace string like 'application.domain.key'",
      successStatus: 204,
    })
    .input(type({ '[string]': ClientSettingUserUpdateDtoSchema })),
  getApiV1ClientSettingsUserList: oc
    .route({
      method: 'GET',
      path: '/api/v1/client-settings/user/list',
      tags: ['Client settings'],
      summary: 'Retrieve user client settings',
    })
    .output(type({ '[string]': ClientSettingDtoSchema })),
  getApiV1Collections: oc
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
    .output(PageCollectionDtoSchema),
  postApiV1Collections: oc
    .route({
      method: 'POST',
      path: '/api/v1/collections',
      tags: ['Collections'],
      summary: 'Create collection',
      description: 'Required role: **ADMIN**',
    })
    .input(CollectionCreationDtoSchema)
    .output(CollectionDtoSchema),
  getApiV1CollectionsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/collections/{id}',
      tags: ['Collections'],
      summary: 'Get collection details',
    })
    .input(type({ id: type('string') }))
    .output(CollectionDtoSchema),
  deleteApiV1CollectionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/collections/{id}',
      tags: ['Collections'],
      summary: 'Delete collection',
      description: 'Required role: **ADMIN**',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  patchApiV1CollectionsId: oc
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
    ),
  getApiV1CollectionsIdSeries: oc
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
    .output(PageSeriesDtoSchema),
  getApiV1CollectionsIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/collections/{id}/thumbnail',
      tags: ['Collection Poster'],
      summary: "Get collection's poster image",
    })
    .input(type({ id: type('string') })),
  getApiV1CollectionsIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/collections/{id}/thumbnails',
      tags: ['Collection Poster'],
      summary: "List collection's posters",
    })
    .input(type({ id: type('string') }))
    .output(type(ThumbnailSeriesCollectionDtoSchema).array()),
  postApiV1CollectionsIdThumbnails: oc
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
    .output(ThumbnailSeriesCollectionDtoSchema),
  getApiV1CollectionsIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}',
      tags: ['Collection Poster'],
      summary: 'Get collection poster image',
    })
    .input(type({ id: type('string'), thumbnailId: type('string') })),
  deleteApiV1CollectionsIdThumbnailsThumbnailId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}',
      tags: ['Collection Poster'],
      summary: 'Delete collection poster',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ id: type('string'), thumbnailId: type('string') })),
  putApiV1CollectionsIdThumbnailsThumbnailIdSelected: oc
    .route({
      method: 'PUT',
      path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}/selected',
      tags: ['Collection Poster'],
      summary: 'Mark collection poster as selected',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ id: type('string'), thumbnailId: type('string') })),
  postApiV1Filesystem: oc
    .route({
      method: 'POST',
      path: '/api/v1/filesystem',
      tags: ['File system'],
      summary: 'Directory listing',
      description:
        "List folders and files from the host server's file system. If no request body is passed then the root directories are returned.\n\nRequired role: **ADMIN**",
    })
    .input(DirectoryRequestDtoSchema)
    .output(DirectoryListingDtoSchema),
  getApiV1FontsFamilies: oc
    .route({
      method: 'GET',
      path: '/api/v1/fonts/families',
      tags: ['Fonts'],
      summary: 'List font families',
      description: 'List all available font families.',
    })
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1FontsResourceFontFamilyCss: oc
    .route({
      method: 'GET',
      path: '/api/v1/fonts/resource/{fontFamily}/css',
      tags: ['Fonts'],
      summary: 'Download CSS file',
      description:
        'Download a CSS file with the @font-face block for the font family. This is used by the Epub Reader to change fonts.',
    })
    .input(type({ fontFamily: type('string') }))
    .output(type('File')),
  getApiV1FontsResourceFontFamilyFontFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/fonts/resource/{fontFamily}/{fontFile}',
      tags: ['Fonts'],
      summary: 'Download font file',
    })
    .input(type({ fontFamily: type('string'), fontFile: type('string') }))
    .output(type('File')),
  getApiV1Genres: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1History: oc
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
    .output(PageHistoricalEventDtoSchema),
  getApiV1Languages: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1Libraries: oc
    .route({
      method: 'GET',
      path: '/api/v1/libraries',
      tags: ['Libraries'],
      summary: 'List all libraries',
      description: "The libraries are filtered based on the current user's permissions",
    })
    .output(type(LibraryDtoSchema).array()),
  postApiV1Libraries: oc
    .route({
      method: 'POST',
      path: '/api/v1/libraries',
      tags: ['Libraries'],
      summary: 'Create a library',
      description: 'Required role: **ADMIN**',
    })
    .input(LibraryCreationDtoSchema)
    .output(LibraryDtoSchema),
  getApiV1LibrariesLibraryId: oc
    .route({
      method: 'GET',
      path: '/api/v1/libraries/{libraryId}',
      tags: ['Libraries'],
      summary: 'Get details for a single library',
    })
    .input(type({ libraryId: type('string') }))
    .output(LibraryDtoSchema),
  putApiV1LibrariesLibraryId: oc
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
    ),
  deleteApiV1LibrariesLibraryId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/libraries/{libraryId}',
      tags: ['Libraries'],
      summary: 'Delete a library',
      description: 'Required role: **ADMIN**',
      successStatus: 204,
    })
    .input(type({ libraryId: type('string') })),
  patchApiV1LibrariesLibraryId: oc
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
    ),
  postApiV1LibrariesLibraryIdAnalyze: oc
    .route({
      method: 'POST',
      path: '/api/v1/libraries/{libraryId}/analyze',
      tags: ['Libraries'],
      summary: 'Analyze a library',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ libraryId: type('string') })),
  postApiV1LibrariesLibraryIdEmptyTrash: oc
    .route({
      method: 'POST',
      path: '/api/v1/libraries/{libraryId}/empty-trash',
      tags: ['Libraries'],
      summary: 'Empty trash for a library',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ libraryId: type('string') })),
  postApiV1LibrariesLibraryIdMetadataRefresh: oc
    .route({
      method: 'POST',
      path: '/api/v1/libraries/{libraryId}/metadata/refresh',
      tags: ['Libraries'],
      summary: 'Refresh metadata for a library',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ libraryId: type('string') })),
  postApiV1LibrariesLibraryIdScan: oc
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
    ),
  getApiV1LoginSetCookie: oc.route({
    method: 'GET',
    path: '/api/v1/login/set-cookie',
    tags: ['User session'],
    summary: 'Set cookie',
    description:
      'Forcefully return Set-Cookie header, even if the session is contained in the X-Auth-Token header.',
    successStatus: 204,
  }),
  getApiV1Oauth2Providers: oc
    .route({
      method: 'GET',
      path: '/api/v1/oauth2/providers',
      tags: ['OAuth2'],
      summary: 'List registered OAuth2 providers',
    })
    .output(type(OAuth2ClientDtoSchema).array()),
  getApiV1PageHashes: oc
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
    .output(PagePageHashKnownDtoSchema),
  putApiV1PageHashes: oc
    .route({
      method: 'PUT',
      path: '/api/v1/page-hashes',
      tags: ['Duplicate Pages'],
      summary: 'Mark duplicate page as known',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(PageHashCreationDtoSchema),
  getApiV1PageHashesUnknown: oc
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
    .output(PagePageHashUnknownDtoSchema),
  getApiV1PageHashesUnknownPageHashThumbnail: oc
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
    ),
  getApiV1PageHashesPageHash: oc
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
    .output(PagePageHashMatchDtoSchema),
  postApiV1PageHashesPageHashDeleteAll: oc
    .route({
      method: 'POST',
      path: '/api/v1/page-hashes/{pageHash}/delete-all',
      tags: ['Duplicate Pages'],
      summary: 'Delete all duplicate pages by hash',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ pageHash: type('string') })),
  postApiV1PageHashesPageHashDeleteMatch: oc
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
    ),
  getApiV1PageHashesPageHashThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/page-hashes/{pageHash}/thumbnail',
      tags: ['Duplicate Pages'],
      summary: 'Get known duplicate image thumbnail',
      description: 'Required role: **ADMIN**',
    })
    .input(type({ pageHash: type('string') })),
  getApiV1Publishers: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1Readlists: oc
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
    .output(PageReadListDtoSchema),
  postApiV1Readlists: oc
    .route({
      method: 'POST',
      path: '/api/v1/readlists',
      tags: ['Readlists'],
      summary: 'Create readlist',
      description: 'Required role: **ADMIN**',
    })
    .input(ReadListCreationDtoSchema)
    .output(ReadListDtoSchema),
  postApiV1ReadlistsMatchComicrack: oc
    .route({
      method: 'POST',
      path: '/api/v1/readlists/match/comicrack',
      tags: ['ComicRack'],
      summary: 'Match ComicRack list',
      description: 'Required role: **ADMIN**',
    })
    .output(ReadListRequestMatchDtoSchema),
  getApiV1ReadlistsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}',
      tags: ['Readlists'],
      summary: 'Get readlist details',
    })
    .input(type({ id: type('string') }))
    .output(ReadListDtoSchema),
  deleteApiV1ReadlistsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/readlists/{id}',
      tags: ['Readlists'],
      summary: 'Delete readlist',
      description: 'Required role: **ADMIN**',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  patchApiV1ReadlistsId: oc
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
    ),
  getApiV1ReadlistsIdBooks: oc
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
    .output(PageBookDtoSchema),
  getApiV1ReadlistsIdBooksBookIdNext: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/books/{bookId}/next',
      tags: ['Readlist Books'],
      summary: 'Get next book in readlist',
    })
    .input(type({ id: type('string'), bookId: type('string') }))
    .output(BookDtoSchema),
  getApiV1ReadlistsIdBooksBookIdPrevious: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/books/{bookId}/previous',
      tags: ['Readlist Books'],
      summary: 'Get previous book in readlist',
    })
    .input(type({ id: type('string'), bookId: type('string') }))
    .output(BookDtoSchema),
  getApiV1ReadlistsIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/file',
      tags: ['Readlists'],
      summary: 'Download readlist',
      description: 'Download the whole readlist as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(type({ id: type('string') }))
    .output(StreamingResponseBodySchema),
  getApiV1ReadlistsIdReadProgressTachiyomi: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/read-progress/tachiyomi',
      tags: ['Mihon'],
      summary: 'Get readlist read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
    })
    .input(type({ id: type('string') }))
    .output(TachiyomiReadProgressDtoSchema),
  putApiV1ReadlistsIdReadProgressTachiyomi: oc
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
    ),
  getApiV1ReadlistsIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/thumbnail',
      tags: ['Readlist Poster'],
      summary: "Get readlist's poster image",
    })
    .input(type({ id: type('string') })),
  getApiV1ReadlistsIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/thumbnails',
      tags: ['Readlist Poster'],
      summary: "List readlist's posters",
    })
    .input(type({ id: type('string') }))
    .output(type(ThumbnailReadListDtoSchema).array()),
  postApiV1ReadlistsIdThumbnails: oc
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
    .output(ThumbnailReadListDtoSchema),
  getApiV1ReadlistsIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}',
      tags: ['Readlist Poster'],
      summary: 'Get readlist poster image',
    })
    .input(type({ id: type('string'), thumbnailId: type('string') })),
  deleteApiV1ReadlistsIdThumbnailsThumbnailId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}',
      tags: ['Readlist Poster'],
      summary: 'Delete readlist poster',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ id: type('string'), thumbnailId: type('string') })),
  putApiV1ReadlistsIdThumbnailsThumbnailIdSelected: oc
    .route({
      method: 'PUT',
      path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}/selected',
      tags: ['Readlist Poster'],
      summary: 'Mark readlist poster as selected',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ id: type('string'), thumbnailId: type('string') })),
  getApiV1Releases: oc
    .route({
      method: 'GET',
      path: '/api/v1/releases',
      tags: ['Releases'],
      summary: 'List releases',
      description: 'Required role: **ADMIN**',
    })
    .output(type(ReleaseDtoSchema).array()),
  getApiV1Series: oc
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
    .output(PageSeriesDtoSchema),
  getApiV1SeriesAlphabeticalGroups: oc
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
    .output(type(GroupCountDtoSchema).array()),
  getApiV1SeriesLatest: oc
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
    .output(PageSeriesDtoSchema),
  postApiV1SeriesList: oc
    .route({
      method: 'POST',
      path: '/api/v1/series/list',
      tags: ['Series'],
      summary: 'List series',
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
        'condition?': SearchConditionSeriesSchema,
        'fullTextSearch?': type('string'),
      }),
    )
    .output(PageSeriesDtoSchema),
  postApiV1SeriesListAlphabeticalGroups: oc
    .route({
      method: 'POST',
      path: '/api/v1/series/list/alphabetical-groups',
      tags: ['Series'],
      summary: 'List series groups',
      description: 'List series grouped by the first character of their sort title.',
    })
    .input(SeriesSearchSchema)
    .output(type(GroupCountDtoSchema).array()),
  getApiV1SeriesNew: oc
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
    .output(PageSeriesDtoSchema),
  getApiV1SeriesReleaseDates: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1SeriesUpdated: oc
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
    .output(PageSeriesDtoSchema),
  getApiV1SeriesSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}',
      tags: ['Series'],
      summary: 'Get series details',
    })
    .input(type({ seriesId: type('string') }))
    .output(SeriesDtoSchema),
  postApiV1SeriesSeriesIdAnalyze: oc
    .route({
      method: 'POST',
      path: '/api/v1/series/{seriesId}/analyze',
      tags: ['Series'],
      summary: 'Analyze series',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ seriesId: type('string') })),
  getApiV1SeriesSeriesIdBooks: oc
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
    .output(PageBookDtoSchema),
  getApiV1SeriesSeriesIdCollections: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/collections',
      tags: ['Series'],
      summary: "List series' collections",
    })
    .input(type({ seriesId: type('string') }))
    .output(type(CollectionDtoSchema).array()),
  getApiV1SeriesSeriesIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/file',
      tags: ['Series'],
      summary: 'Download series',
      description: 'Download the whole series as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(type({ seriesId: type('string') }))
    .output(StreamingResponseBodySchema),
  deleteApiV1SeriesSeriesIdFile: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/series/{seriesId}/file',
      tags: ['Series'],
      summary: 'Delete series files',
      description: "Delete all of the series' books files on disk.\n\nRequired role: **ADMIN**",
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ seriesId: type('string') })),
  patchApiV1SeriesSeriesIdMetadata: oc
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
    ),
  postApiV1SeriesSeriesIdMetadataRefresh: oc
    .route({
      method: 'POST',
      path: '/api/v1/series/{seriesId}/metadata/refresh',
      tags: ['Series'],
      summary: 'Refresh series metadata',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ seriesId: type('string') })),
  postApiV1SeriesSeriesIdReadProgress: oc
    .route({
      method: 'POST',
      path: '/api/v1/series/{seriesId}/read-progress',
      tags: ['Series'],
      summary: 'Mark series as read',
      description: 'Mark all book for series as read',
      successStatus: 204,
    })
    .input(type({ seriesId: type('string') })),
  deleteApiV1SeriesSeriesIdReadProgress: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/series/{seriesId}/read-progress',
      tags: ['Series'],
      summary: 'Mark series as unread',
      description: 'Mark all book for series as unread',
      successStatus: 204,
    })
    .input(type({ seriesId: type('string') })),
  getApiV1SeriesSeriesIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/thumbnail',
      tags: ['Series Poster'],
      summary: "Get series' poster image",
    })
    .input(type({ seriesId: type('string') })),
  getApiV1SeriesSeriesIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/thumbnails',
      tags: ['Series Poster'],
      summary: 'List series posters',
    })
    .input(type({ seriesId: type('string') }))
    .output(type(ThumbnailSeriesDtoSchema).array()),
  postApiV1SeriesSeriesIdThumbnails: oc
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
    .output(ThumbnailSeriesDtoSchema),
  getApiV1SeriesSeriesIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}',
      tags: ['Series Poster'],
      summary: 'Get series poster image',
    })
    .input(type({ seriesId: type('string'), thumbnailId: type('string') })),
  deleteApiV1SeriesSeriesIdThumbnailsThumbnailId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}',
      tags: ['Series Poster'],
      summary: 'Delete series poster',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ seriesId: type('string'), thumbnailId: type('string') })),
  putApiV1SeriesSeriesIdThumbnailsThumbnailIdSelected: oc
    .route({
      method: 'PUT',
      path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}/selected',
      tags: ['Series Poster'],
      summary: 'Mark series poster as selected',
      description: 'Required role: **ADMIN**',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(type({ seriesId: type('string'), thumbnailId: type('string') })),
  getApiV1Settings: oc
    .route({
      method: 'GET',
      path: '/api/v1/settings',
      tags: ['Server settings'],
      summary: 'Retrieve server settings',
    })
    .output(SettingsDtoSchema),
  patchApiV1Settings: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/settings',
      tags: ['Server settings'],
      summary: 'Update server settings',
      description: "You can omit fields you don't want to update\n\nRequired role: **ADMIN**",
      successStatus: 204,
    })
    .input(SettingsUpdateDtoSchema),
  getApiV1SharingLabels: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  deleteApiV1SyncpointsMe: oc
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
    ),
  getApiV1Tags: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1TagsBook: oc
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
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  getApiV1TagsSeries: oc
    .route({
      method: 'GET',
      path: '/api/v1/tags/series',
      tags: ['Deprecated', 'Referential metadata'],
      summary: 'List series tags',
      description: 'Use GET /v2/tags instead. Deprecated since 1.26.0',
      deprecated: true,
    })
    .input(type({ 'library_id?': type('string'), 'collection_id?': type('string') }))
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length)),
  deleteApiV1Tasks: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tasks',
      tags: ['Tasks'],
      summary: 'Clear task queue',
      description: 'Cancel all tasks queued\n\nRequired role: **ADMIN**',
    })
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiV1TransientBooks: oc
    .route({
      method: 'POST',
      path: '/api/v1/transient-books',
      tags: ['Import'],
      summary: 'Scan folder for transient books',
      description: 'Scan provided folder for transient books.\n\nRequired role: **ADMIN**',
    })
    .input(ScanRequestDtoSchema)
    .output(type(TransientBookDtoSchema).array()),
  postApiV1TransientBooksIdAnalyze: oc
    .route({
      method: 'POST',
      path: '/api/v1/transient-books/{id}/analyze',
      tags: ['Import'],
      summary: 'Analyze transient book',
      description: 'Required role: **ADMIN**',
    })
    .input(type({ id: type('string') }))
    .output(TransientBookDtoSchema),
  getApiV1TransientBooksIdPagesPageNumber: oc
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
    .output(type('string')),
  getApiV2AgeRatings: oc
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
    .output(PageIntegerSchema),
  getApiV2Authors: oc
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
    .output(PageAuthorDtoSchema),
  getApiV2AuthorsNames: oc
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
    .output(PageStringSchema),
  getApiV2AuthorsRoles: oc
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
    .output(PageStringSchema),
  getApiV2Genres: oc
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
    .output(PageStringSchema),
  getApiV2Languages: oc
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
    .output(PageStringSchema),
  getApiV2Publishers: oc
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
    .output(PageStringSchema),
  getApiV2SeriesReleaseYears: oc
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
    .output(PageStringSchema),
  getApiV2SeriesSeriesIdReadProgressTachiyomi: oc
    .route({
      method: 'GET',
      path: '/api/v2/series/{seriesId}/read-progress/tachiyomi',
      tags: ['Mihon'],
      summary: 'Get series read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
    })
    .input(type({ seriesId: type('string') }))
    .output(TachiyomiReadProgressV2DtoSchema),
  putApiV2SeriesSeriesIdReadProgressTachiyomi: oc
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
    ),
  getApiV2SharingLabels: oc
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
    .output(PageStringSchema),
  getApiV2Tags: oc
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
    .output(PageStringSchema),
  getApiV2Users: oc
    .route({
      method: 'GET',
      path: '/api/v2/users',
      tags: ['Users'],
      summary: 'List users',
      description: 'Required role: **ADMIN**',
    })
    .output(type(UserDtoSchema).array()),
  postApiV2Users: oc
    .route({
      method: 'POST',
      path: '/api/v2/users',
      tags: ['Users'],
      summary: 'Create user',
      description: 'Required role: **ADMIN**',
      successStatus: 201,
    })
    .input(UserCreationDtoSchema)
    .output(UserDtoSchema),
  getApiV2UsersAuthenticationActivity: oc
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
    .output(PageAuthenticationActivityDtoSchema),
  getApiV2UsersMe: oc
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
    .output(UserDtoSchema),
  getApiV2UsersMeApiKeys: oc
    .route({
      method: 'GET',
      path: '/api/v2/users/me/api-keys',
      tags: ['API Keys'],
      summary: 'Retrieve API keys',
    })
    .output(type(ApiKeyDtoSchema).array()),
  postApiV2UsersMeApiKeys: oc
    .route({
      method: 'POST',
      path: '/api/v2/users/me/api-keys',
      tags: ['API Keys'],
      summary: 'Create API key',
    })
    .input(ApiKeyRequestDtoSchema)
    .output(ApiKeyDtoSchema),
  deleteApiV2UsersMeApiKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/users/me/api-keys/{keyId}',
      tags: ['API Keys'],
      summary: 'Delete API key',
      successStatus: 204,
    })
    .input(type({ keyId: type('string') })),
  getApiV2UsersMeAuthenticationActivity: oc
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
    .output(PageAuthenticationActivityDtoSchema),
  patchApiV2UsersMePassword: oc
    .route({
      method: 'PATCH',
      path: '/api/v2/users/me/password',
      tags: ['Current user'],
      summary: "Update current user's password",
      successStatus: 204,
    })
    .input(PasswordUpdateDtoSchema),
  deleteApiV2UsersId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/users/{id}',
      tags: ['Users'],
      summary: 'Delete user',
      description: 'Required role: **ADMIN**',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  patchApiV2UsersId: oc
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
    ),
  getApiV2UsersIdAuthenticationActivityLatest: oc
    .route({
      method: 'GET',
      path: '/api/v2/users/{id}/authentication-activity/latest',
      tags: ['Users'],
      summary: 'Retrieve latest authentication activity for a user',
      description: 'Required role: **ADMIN**',
    })
    .input(type({ id: type('string'), 'apikey_id?': type('string') }))
    .output(AuthenticationActivityDtoSchema),
  patchApiV2UsersIdPassword: oc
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
    ),
  getApiV3NotableEntities: oc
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
    .output(PageResponseNotableEntityDtoSchema),
  getApiV3NotableEntitiesKinds: oc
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
    .output(PageResponseStringSchema),
  getApiV3NotableEntitiesNames: oc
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
    .output(PageResponseStringSchema),
}
