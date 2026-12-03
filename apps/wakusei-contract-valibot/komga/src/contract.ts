import { oc } from '@orpc/contract'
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
    .output(v.any()),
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
    ),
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
    .input(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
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
      v.object({
        search: v.optional(v.optional(v.string(), '')),
        library_id: v.optional(v.string()),
        collection_id: v.optional(v.string()),
        series_id: v.optional(v.string()),
      }),
    )
    .output(v.array(AuthorDtoSchema)),
  getApiV1AuthorsNames: oc
    .route({
      method: 'GET',
      path: '/api/v1/authors/names',
      tags: ['Deprecated', 'Referential metadata'],
      summary: "List authors' names",
      description: 'Use GET /v2/authors/names instead. Deprecated since 1.26.0',
      deprecated: true,
    })
    .input(v.object({ search: v.optional(v.optional(v.string(), '')) }))
    .output(v.array(v.string())),
  getApiV1AuthorsRoles: oc
    .route({
      method: 'GET',
      path: '/api/v1/authors/roles',
      tags: ['Deprecated', 'Referential metadata'],
      summary: "List authors' roles",
      description: 'Use GET /v2/authors/roles instead. Deprecated since 1.26.0',
      deprecated: true,
    })
    .output(v.array(v.string())),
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
    .output(PageBookDtoSchema),
  postApiV1BooksList: oc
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
      v.pipe(
        v.record(v.string(), BookMetadataUpdateDtoSchema),
        v.description(
          "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
        ),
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
      v.object({
        for_bigger_result_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getApiV1BooksBookId: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}',
      tags: ['Books'],
      summary: 'Get book details',
    })
    .input(v.object({ bookId: v.string() }))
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
    .input(v.object({ bookId: v.string() })),
  getApiV1BooksBookIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/file',
      tags: ['Books'],
      summary: 'Download book file',
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(v.object({ bookId: v.string() }))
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
    .input(v.object({ bookId: v.string() })),
  getApiV1BooksBookIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/file/*',
      tags: ['Books'],
      summary: 'Download book file',
      description: 'Download the book file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(v.object({ bookId: v.string() }))
    .output(StreamingResponseBodySchema),
  getApiV1BooksBookIdManifest: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest",
    })
    .input(v.object({ bookId: v.string() }))
    .output(WPPublicationDtoSchema),
  getApiV1BooksBookIdManifestDivina: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest/divina',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (DiViNa)",
    })
    .input(v.object({ bookId: v.string() }))
    .output(WPPublicationDtoSchema),
  getApiV1BooksBookIdManifestEpub: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest/epub',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (Epub)",
    })
    .input(v.object({ bookId: v.string() }))
    .output(WPPublicationDtoSchema),
  getApiV1BooksBookIdManifestPdf: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/manifest/pdf',
      tags: ['WebPub Manifest'],
      summary: "Get book's WebPub manifest (PDF)",
    })
    .input(v.object({ bookId: v.string() }))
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
    .input(v.object({ bookId: v.string() })),
  getApiV1BooksBookIdNext: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/next',
      tags: ['Books'],
      summary: 'Get next book in series',
    })
    .input(v.object({ bookId: v.string() }))
    .output(BookDtoSchema),
  getApiV1BooksBookIdPages: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/pages',
      tags: ['Book Pages'],
      summary: 'List book pages',
    })
    .input(v.object({ bookId: v.string() }))
    .output(v.array(PageDtoSchema)),
  getApiV1BooksBookIdPagesPageNumber: oc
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
    .output(v.string()),
  getApiV1BooksBookIdPagesPageNumberThumbnail: oc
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
    .input(v.object({ bookId: v.string() }))
    .output(R2PositionsSchema),
  getApiV1BooksBookIdPrevious: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/previous',
      tags: ['Books'],
      summary: 'Get previous book in series',
    })
    .input(v.object({ bookId: v.string() }))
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
    .input(v.object({ bookId: v.string() }))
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
    .input(v.object({ bookId: v.string() })),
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
      v.object({
        bookId: v.string(),
        completed: v.optional(v.boolean()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
  getApiV1BooksBookIdReadlists: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/readlists',
      tags: ['Books'],
      summary: "List book's readlists",
    })
    .input(v.object({ bookId: v.string() }))
    .output(v.array(ReadListDtoSchema)),
  getApiV1BooksBookIdResourceResource: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/resource/{resource}',
      tags: ['WebPub Manifest'],
      summary: 'Get Epub resource',
      description: 'Return a resource from within an Epub book.',
    })
    .input(v.object({ bookId: v.string(), resource: v.string() }))
    .output(v.string()),
  getApiV1BooksBookIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/thumbnail',
      tags: ['Book Poster'],
      summary: "Get book's poster image",
    })
    .input(v.object({ bookId: v.string() })),
  getApiV1BooksBookIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/thumbnails',
      tags: ['Book Poster'],
      summary: 'List book posters',
    })
    .input(v.object({ bookId: v.string() }))
    .output(v.array(ThumbnailBookDtoSchema)),
  postApiV1BooksBookIdThumbnails: oc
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
    .output(ThumbnailBookDtoSchema),
  getApiV1BooksBookIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/books/{bookId}/thumbnails/{thumbnailId}',
      tags: ['Book Poster'],
      summary: 'Get book poster image',
    })
    .input(v.object({ bookId: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ bookId: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ bookId: v.string(), thumbnailId: v.string() })),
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
    .input(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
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
    .input(v.record(v.string(), ClientSettingGlobalUpdateDtoSchema)),
  getApiV1ClientSettingsGlobalList: oc
    .route({
      method: 'GET',
      path: '/api/v1/client-settings/global/list',
      tags: ['Client settings'],
      summary: 'Retrieve global client settings',
      description:
        "For unauthenticated users, only settings with 'allowUnauthorized=true' will be returned.",
    })
    .output(v.record(v.string(), ClientSettingDtoSchema)),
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
    .input(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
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
    .input(v.record(v.string(), ClientSettingUserUpdateDtoSchema)),
  getApiV1ClientSettingsUserList: oc
    .route({
      method: 'GET',
      path: '/api/v1/client-settings/user/list',
      tags: ['Client settings'],
      summary: 'Retrieve user client settings',
    })
    .output(v.record(v.string(), ClientSettingDtoSchema)),
  getApiV1Collections: oc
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        name: v.optional(v.string()),
        ordered: v.optional(v.boolean()),
        seriesIds: v.optional(v.array(v.string())),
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
    .output(PageSeriesDtoSchema),
  getApiV1CollectionsIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/collections/{id}/thumbnail',
      tags: ['Collection Poster'],
      summary: "Get collection's poster image",
    })
    .input(v.object({ id: v.string() })),
  getApiV1CollectionsIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/collections/{id}/thumbnails',
      tags: ['Collection Poster'],
      summary: "List collection's posters",
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(ThumbnailSeriesCollectionDtoSchema)),
  postApiV1CollectionsIdThumbnails: oc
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
    .output(ThumbnailSeriesCollectionDtoSchema),
  getApiV1CollectionsIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/collections/{id}/thumbnails/{thumbnailId}',
      tags: ['Collection Poster'],
      summary: 'Get collection poster image',
    })
    .input(v.object({ id: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ id: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ id: v.string(), thumbnailId: v.string() })),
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
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  getApiV1FontsResourceFontFamilyCss: oc
    .route({
      method: 'GET',
      path: '/api/v1/fonts/resource/{fontFamily}/css',
      tags: ['Fonts'],
      summary: 'Download CSS file',
      description:
        'Download a CSS file with the @font-face block for the font family. This is used by the Epub Reader to change fonts.',
    })
    .input(v.object({ fontFamily: v.string() }))
    .output(v.file()),
  getApiV1FontsResourceFontFamilyFontFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/fonts/resource/{fontFamily}/{fontFile}',
      tags: ['Fonts'],
      summary: 'Download font file',
    })
    .input(v.object({ fontFamily: v.string(), fontFile: v.string() }))
    .output(v.file()),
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
    ),
  getApiV1History: oc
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
    ),
  getApiV1Libraries: oc
    .route({
      method: 'GET',
      path: '/api/v1/libraries',
      tags: ['Libraries'],
      summary: 'List all libraries',
      description: "The libraries are filtered based on the current user's permissions",
    })
    .output(v.array(LibraryDtoSchema)),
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
    .input(v.object({ libraryId: v.string() }))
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
    .input(v.object({ libraryId: v.string() })),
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
    .input(v.object({ libraryId: v.string() })),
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
    .input(v.object({ libraryId: v.string() })),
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
    .input(v.object({ libraryId: v.string() })),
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
    .output(v.array(OAuth2ClientDtoSchema)),
  getApiV1PageHashes: oc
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
    .input(v.object({ pageHash: v.string() })),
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
    ),
  getApiV1PageHashesPageHashThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/page-hashes/{pageHash}/thumbnail',
      tags: ['Duplicate Pages'],
      summary: 'Get known duplicate image thumbnail',
      description: 'Required role: **ADMIN**',
    })
    .input(v.object({ pageHash: v.string() })),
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
    ),
  getApiV1Readlists: oc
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        bookIds: v.optional(v.array(v.string())),
        name: v.optional(v.string()),
        ordered: v.optional(v.boolean()),
        summary: v.optional(v.string()),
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
    .output(PageBookDtoSchema),
  getApiV1ReadlistsIdBooksBookIdNext: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/books/{bookId}/next',
      tags: ['Readlist Books'],
      summary: 'Get next book in readlist',
    })
    .input(v.object({ id: v.string(), bookId: v.string() }))
    .output(BookDtoSchema),
  getApiV1ReadlistsIdBooksBookIdPrevious: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/books/{bookId}/previous',
      tags: ['Readlist Books'],
      summary: 'Get previous book in readlist',
    })
    .input(v.object({ id: v.string(), bookId: v.string() }))
    .output(BookDtoSchema),
  getApiV1ReadlistsIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/file',
      tags: ['Readlists'],
      summary: 'Download readlist',
      description: 'Download the whole readlist as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(v.object({ id: v.string() }))
    .output(StreamingResponseBodySchema),
  getApiV1ReadlistsIdReadProgressTachiyomi: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/read-progress/tachiyomi',
      tags: ['Mihon'],
      summary: 'Get readlist read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
    })
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        lastBookRead: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getApiV1ReadlistsIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/thumbnail',
      tags: ['Readlist Poster'],
      summary: "Get readlist's poster image",
    })
    .input(v.object({ id: v.string() })),
  getApiV1ReadlistsIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/thumbnails',
      tags: ['Readlist Poster'],
      summary: "List readlist's posters",
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(ThumbnailReadListDtoSchema)),
  postApiV1ReadlistsIdThumbnails: oc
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
    .output(ThumbnailReadListDtoSchema),
  getApiV1ReadlistsIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/readlists/{id}/thumbnails/{thumbnailId}',
      tags: ['Readlist Poster'],
      summary: 'Get readlist poster image',
    })
    .input(v.object({ id: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ id: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ id: v.string(), thumbnailId: v.string() })),
  getApiV1Releases: oc
    .route({
      method: 'GET',
      path: '/api/v1/releases',
      tags: ['Releases'],
      summary: 'List releases',
      description: 'Required role: **ADMIN**',
    })
    .output(v.array(ReleaseDtoSchema)),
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
    .output(v.array(GroupCountDtoSchema)),
  getApiV1SeriesLatest: oc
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
    .output(PageSeriesDtoSchema),
  postApiV1SeriesList: oc
    .route({
      method: 'POST',
      path: '/api/v1/series/list',
      tags: ['Series'],
      summary: 'List series',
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
        condition: v.optional(SearchConditionSeriesSchema),
        fullTextSearch: v.optional(v.string()),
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
    .output(v.array(GroupCountDtoSchema)),
  getApiV1SeriesNew: oc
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
    ),
  getApiV1SeriesUpdated: oc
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
    .output(PageSeriesDtoSchema),
  getApiV1SeriesSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}',
      tags: ['Series'],
      summary: 'Get series details',
    })
    .input(v.object({ seriesId: v.string() }))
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
    .input(v.object({ seriesId: v.string() })),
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
    .output(PageBookDtoSchema),
  getApiV1SeriesSeriesIdCollections: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/collections',
      tags: ['Series'],
      summary: "List series' collections",
    })
    .input(v.object({ seriesId: v.string() }))
    .output(v.array(CollectionDtoSchema)),
  getApiV1SeriesSeriesIdFile: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/file',
      tags: ['Series'],
      summary: 'Download series',
      description: 'Download the whole series as a ZIP file.\n\nRequired role: **FILE_DOWNLOAD**',
    })
    .input(v.object({ seriesId: v.string() }))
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
    .input(v.object({ seriesId: v.string() })),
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
    .input(v.object({ seriesId: v.string() })),
  postApiV1SeriesSeriesIdReadProgress: oc
    .route({
      method: 'POST',
      path: '/api/v1/series/{seriesId}/read-progress',
      tags: ['Series'],
      summary: 'Mark series as read',
      description: 'Mark all book for series as read',
      successStatus: 204,
    })
    .input(v.object({ seriesId: v.string() })),
  deleteApiV1SeriesSeriesIdReadProgress: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/series/{seriesId}/read-progress',
      tags: ['Series'],
      summary: 'Mark series as unread',
      description: 'Mark all book for series as unread',
      successStatus: 204,
    })
    .input(v.object({ seriesId: v.string() })),
  getApiV1SeriesSeriesIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/thumbnail',
      tags: ['Series Poster'],
      summary: "Get series' poster image",
    })
    .input(v.object({ seriesId: v.string() })),
  getApiV1SeriesSeriesIdThumbnails: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/thumbnails',
      tags: ['Series Poster'],
      summary: 'List series posters',
    })
    .input(v.object({ seriesId: v.string() }))
    .output(v.array(ThumbnailSeriesDtoSchema)),
  postApiV1SeriesSeriesIdThumbnails: oc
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
    .output(ThumbnailSeriesDtoSchema),
  getApiV1SeriesSeriesIdThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}',
      tags: ['Series Poster'],
      summary: 'Get series poster image',
    })
    .input(v.object({ seriesId: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ seriesId: v.string(), thumbnailId: v.string() })),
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
    .input(v.object({ seriesId: v.string(), thumbnailId: v.string() })),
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
    ),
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
      v.object({
        key_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    ),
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
    ),
  getApiV1TagsSeries: oc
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
    ),
  deleteApiV1Tasks: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tasks',
      tags: ['Tasks'],
      summary: 'Clear task queue',
      description: 'Cancel all tasks queued\n\nRequired role: **ADMIN**',
    })
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  postApiV1TransientBooks: oc
    .route({
      method: 'POST',
      path: '/api/v1/transient-books',
      tags: ['Import'],
      summary: 'Scan folder for transient books',
      description: 'Scan provided folder for transient books.\n\nRequired role: **ADMIN**',
    })
    .input(ScanRequestDtoSchema)
    .output(v.array(TransientBookDtoSchema)),
  postApiV1TransientBooksIdAnalyze: oc
    .route({
      method: 'POST',
      path: '/api/v1/transient-books/{id}/analyze',
      tags: ['Import'],
      summary: 'Analyze transient book',
      description: 'Required role: **ADMIN**',
    })
    .input(v.object({ id: v.string() }))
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
    .output(v.string()),
  getApiV2AgeRatings: oc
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
    .output(PageStringSchema),
  getApiV2SeriesSeriesIdReadProgressTachiyomi: oc
    .route({
      method: 'GET',
      path: '/api/v2/series/{seriesId}/read-progress/tachiyomi',
      tags: ['Mihon'],
      summary: 'Get series read progress (Mihon)',
      description: 'Mihon specific, due to how read progress is handled in Mihon.',
    })
    .input(v.object({ seriesId: v.string() }))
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
      v.object({
        seriesId: v.string(),
        lastBookNumberSortRead: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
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
    .output(PageStringSchema),
  getApiV2Users: oc
    .route({
      method: 'GET',
      path: '/api/v2/users',
      tags: ['Users'],
      summary: 'List users',
      description: 'Required role: **ADMIN**',
    })
    .output(v.array(UserDtoSchema)),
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
    .output(PageAuthenticationActivityDtoSchema),
  getApiV2UsersMe: oc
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
    .output(UserDtoSchema),
  getApiV2UsersMeApiKeys: oc
    .route({
      method: 'GET',
      path: '/api/v2/users/me/api-keys',
      tags: ['API Keys'],
      summary: 'Retrieve API keys',
    })
    .output(v.array(ApiKeyDtoSchema)),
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
    .input(v.object({ keyId: v.string() })),
  getApiV2UsersMeAuthenticationActivity: oc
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
    .input(v.object({ id: v.string() })),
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
    ),
  getApiV2UsersIdAuthenticationActivityLatest: oc
    .route({
      method: 'GET',
      path: '/api/v2/users/{id}/authentication-activity/latest',
      tags: ['Users'],
      summary: 'Retrieve latest authentication activity for a user',
      description: 'Required role: **ADMIN**',
    })
    .input(v.object({ id: v.string(), apikey_id: v.optional(v.string()) }))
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
    .input(v.object({ id: v.string(), password: v.pipe(v.string(), v.minCodePoints(1)) })),
  getApiV3NotableEntities: oc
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
    .output(PageResponseStringSchema),
}
