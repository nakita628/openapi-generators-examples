import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AppriseApiUrlSchema,
  AuthorAsinSchema,
  AuthorDescriptionSchema,
  AuthorExpandedSchema,
  AuthorIdSchema,
  AuthorImagePathSchema,
  AuthorMergedSchema,
  AuthorNameSchema,
  AuthorSchema,
  AuthorSearchNameSchema,
  AuthorUpdatedSchema,
  AutoDownloadEpisodesSchema,
  BodyTemplateSchema,
  CollapseSeriesSchema,
  EmailSettingsSchema,
  EnabledSchema,
  EreaderDeviceObjectSchema,
  EreaderNameSchema,
  FilterBySchema,
  FolderIdSchema,
  ImageFormatSchema,
  ImageHeightSchema,
  ImageRawSchema,
  ImageWidthSchema,
  LibraryDisplayOrderSchema,
  LibraryFoldersSchema,
  LibraryIconSchema,
  LibraryIdNullableSchema,
  LibraryIdSchema,
  LibraryIncludeSchema,
  LibraryItemBaseSchema,
  LibraryItemIdSchema,
  LibraryMediaTypeSchema,
  LibraryNameSchema,
  LibraryProviderSchema,
  LibrarySchema,
  LibrarySettingsSchema,
  LimitSchema,
  MaxFailedAttemptsSchema,
  MaxNotificationQueueSchema,
  MediaTypeSchema,
  MinifiedSchema,
  NotificationEventNameSchema,
  NotificationEventSchema,
  NotificationIdSchema,
  NotificationSettingsSchema,
  NotificationTypeSchema,
  PageSchema,
  PodcastEpisodeSchema,
  PodcastIdSchema,
  PodcastSchema,
  RegionSchema,
  SeriesBooksSchema,
  SeriesDescriptionSchema,
  SeriesIdSchema,
  SeriesNameSchema,
  SeriesSchema,
  SeriesWithProgressAndRSSSchema,
  SortBySchema,
  SortDescSchema,
  TitleTemplateSchema,
  TotalSchema,
  UrlsSchema,
} from './components'

export const contract = {
  getApiAuthorsId: oc
    .route({
      method: 'GET',
      path: '/api/authors/{id}',
      tags: ['Authors'],
      summary: 'Get an author by ID',
      description:
        "Get an author by ID. The author's books and series can be included in the response.",
      successDescription: 'getAuthorById OK',
    })
    .input(v.object({ id: AuthorIdSchema, include: v.optional(v.string()) }))
    .output(AuthorSchema),
  deleteApiAuthorsId: oc
    .route({
      method: 'DELETE',
      path: '/api/authors/{id}',
      tags: ['Authors'],
      summary: 'Delete an author by ID',
      description: 'Delete an author by ID. This will remove the author from all books.',
      successDescription: 'deleteAuthorById OK',
    })
    .input(v.object({ id: AuthorIdSchema })),
  patchApiAuthorsId: oc
    .route({
      method: 'PATCH',
      path: '/api/authors/{id}',
      tags: ['Authors'],
      summary: 'Update an author by ID',
      description:
        "Update an author by ID. The author's name and description can be updated. This endpoint will merge two authors if the new author name matches another author name in the database.",
      successDescription: 'updateAuthorById OK',
    })
    .input(
      v.object({
        id: AuthorIdSchema,
        name: v.optional(AuthorNameSchema),
        description: v.optional(AuthorDescriptionSchema),
        imagePath: v.optional(AuthorImagePathSchema),
        asin: v.optional(AuthorAsinSchema),
      }),
    )
    .output(v.union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema])),
  getApiAuthorsIdImage: oc
    .route({
      method: 'GET',
      path: '/api/authors/{id}/image',
      tags: ['Authors'],
      summary: 'Get an author image by author ID',
      description:
        'Get an author image by author ID. The image will be returned in the requested format and size.',
      successDescription: 'getAuthorImageById OK',
    })
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        width: v.optional(ImageWidthSchema),
        height: v.optional(ImageHeightSchema),
        format: v.optional(ImageFormatSchema),
        raw: v.optional(ImageRawSchema),
      }),
    ),
  postApiAuthorsIdImage: oc
    .route({
      method: 'POST',
      path: '/api/authors/{id}/image',
      tags: ['Authors'],
      summary: 'Add an author image to the server',
      description:
        'Add an author image to the server. The image will be downloaded from the provided URL and stored on the server.',
      successDescription: 'addAuthorImageById OK',
    })
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(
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
    ),
  deleteApiAuthorsIdImage: oc
    .route({
      method: 'DELETE',
      path: '/api/authors/{id}/image',
      tags: ['Authors'],
      summary: 'Delete an author image by author ID',
      description:
        'Delete an author image by author ID. This will remove the image from the server and the database.',
      successDescription: 'deleteAuthorImageById OK',
    })
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(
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
    ),
  patchApiAuthorsIdImage: oc
    .route({
      method: 'PATCH',
      path: '/api/authors/{id}/image',
      tags: ['Authors'],
      summary: 'Update an author image by author ID',
      description:
        'Update an author image by author ID. The image will be resized if the width, height, or format is provided.',
      successDescription: 'updateAuthorImageById OK',
    })
    .input(
      v.object({
        id: AuthorIdSchema,
        token: v.optional(v.string()),
        ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        width: v.optional(ImageWidthSchema),
        height: v.optional(ImageHeightSchema),
        format: v.optional(ImageFormatSchema),
        raw: v.optional(ImageRawSchema),
      }),
    ),
  postApiAuthorsIdMatch: oc
    .route({
      method: 'POST',
      path: '/api/authors/{id}/match',
      tags: ['Authors'],
      summary: 'Match the author against Audible using quick match',
      description:
        "Match the author against Audible using quick match. Quick match updates the author's description and image (if no image already existed) with information from audible. Either `asin` or `q` must be provided, with `asin` taking priority if both are provided.",
      successDescription: 'matchAuthorById OK',
    })
    .input(
      v.object({
        id: AuthorIdSchema,
        q: v.optional(AuthorSearchNameSchema),
        asin: v.optional(AuthorAsinSchema),
        region: v.optional(RegionSchema),
      }),
    )
    .output(v.union([AuthorSchema, AuthorUpdatedSchema])),
  getApiEmailsSettings: oc
    .route({
      method: 'GET',
      path: '/api/emails/settings',
      tags: ['Email'],
      summary: 'Get email settings',
      description: 'Get email settings for sending e-books to e-readers.',
      successDescription: 'Successful response - Email',
    })
    .output(EmailSettingsSchema),
  patchApiEmailsSettings: oc
    .route({
      method: 'PATCH',
      path: '/api/emails/settings',
      tags: ['Email'],
      summary: 'Update email settings',
      successDescription: 'Successful response - Email',
    })
    .input(EmailSettingsSchema)
    .output(EmailSettingsSchema),
  postApiEmailsTest: oc.route({
    method: 'POST',
    path: '/api/emails/test',
    tags: ['Email'],
    summary: 'Send test email',
    successDescription: 'Successful response',
  }),
  postApiEmailsEreaderDevices: oc
    .route({
      method: 'POST',
      path: '/api/emails/ereader-devices',
      tags: ['Email'],
      summary: 'Update e-reader devices',
      successDescription: 'Successful response - Ereader',
    })
    .input(v.partial(v.object({ ereaderDevices: v.array(EreaderDeviceObjectSchema) })))
    .output(v.partial(v.object({ ereaderDevices: v.array(EreaderDeviceObjectSchema) }))),
  postApiEmailsSendEbookToDevice: oc
    .route({
      method: 'POST',
      path: '/api/emails/send-ebook-to-device',
      tags: ['Email'],
      summary: 'Send ebook to device',
      successDescription: 'Successful response',
    })
    .input(
      v.partial(v.object({ libraryItemId: LibraryItemIdSchema, deviceName: EreaderNameSchema })),
    ),
  getApiLibraries: oc
    .route({
      method: 'GET',
      path: '/api/libraries',
      tags: ['Libraries'],
      summary: 'Get all libraries on server',
      description: 'Get all libraries on server.',
      successDescription: 'getLibraries OK',
    })
    .output(v.partial(v.object({ libraries: v.array(LibrarySchema) }))),
  postApiLibraries: oc
    .route({
      method: 'POST',
      path: '/api/libraries',
      tags: ['Libraries'],
      summary: 'Create a new library on server',
      description: 'Create a new library on server.',
      successDescription: 'Library found.',
    })
    .input(
      v.object({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        displayOrder: v.optional(LibraryDisplayOrderSchema),
        icon: v.optional(LibraryIconSchema),
        mediaType: v.optional(LibraryMediaTypeSchema),
        provider: v.optional(LibraryProviderSchema),
        settings: v.optional(LibrarySettingsSchema),
      }),
    )
    .output(LibrarySchema),
  getApiLibrariesId: oc
    .route({
      method: 'GET',
      path: '/api/libraries/{id}',
      tags: ['Libraries'],
      summary: 'Get a single library by ID on server',
      description: 'Get a single library by ID on server.',
      successDescription: 'Library found.',
    })
    .input(
      v.object({
        id: LibraryIdSchema,
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(LibrarySchema),
  deleteApiLibrariesId: oc
    .route({
      method: 'DELETE',
      path: '/api/libraries/{id}',
      tags: ['Libraries'],
      summary: 'Delete a single library by ID on server',
      description: 'Delete a single library by ID on server and return the deleted object.',
      successDescription: 'Library found.',
    })
    .input(v.object({ id: LibraryIdSchema }))
    .output(LibrarySchema),
  patchApiLibrariesId: oc
    .route({
      method: 'PATCH',
      path: '/api/libraries/{id}',
      tags: ['Libraries'],
      summary: 'Update a single library by ID on server',
      description: 'Update a single library by ID on server.',
      successDescription: 'Library found.',
    })
    .input(
      v.object({
        id: LibraryIdSchema,
        name: v.optional(LibraryNameSchema),
        folders: v.optional(LibraryFoldersSchema),
        displayOrder: v.optional(LibraryDisplayOrderSchema),
        icon: v.optional(LibraryIconSchema),
        mediaType: v.optional(LibraryMediaTypeSchema),
        provider: v.optional(LibraryProviderSchema),
        settings: v.optional(LibrarySettingsSchema),
      }),
    )
    .output(LibrarySchema),
  getApiLibrariesIdAuthors: oc
    .route({
      method: 'GET',
      path: '/api/libraries/{id}/authors',
      tags: ['Libraries'],
      summary: 'Get all authors in a library',
      description: 'Get all authors in a library by ID on server.',
      successDescription: 'getLibraryAuthors OK',
    })
    .input(v.object({ id: LibraryIdSchema }))
    .output(v.partial(v.object({ authors: v.array(AuthorExpandedSchema) }))),
  getApiLibrariesIdItems: oc
    .route({
      method: 'GET',
      path: '/api/libraries/{id}/items',
      tags: ['Libraries'],
      summary: 'Get items in a library',
      description: 'Get items in a library by ID on server.',
      successDescription: 'getLibraryItems OK',
    })
    .input(
      v.object({
        id: LibraryIdSchema,
        limit: v.optional(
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
        sort: v.optional(v.optional(v.string(), 'name')),
        desc: v.optional(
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
        filter: v.optional(v.string()),
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        collapseSeries: v.optional(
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
      }),
    )
    .output(
      v.partial(
        v.object({
          results: v.array(LibraryItemBaseSchema),
          total: TotalSchema,
          limit: LimitSchema,
          page: PageSchema,
          sortBy: SortBySchema,
          sortDesc: SortDescSchema,
          filterBy: FilterBySchema,
          mediaType: MediaTypeSchema,
          minified: MinifiedSchema,
          collapseSeries: CollapseSeriesSchema,
          include: LibraryIncludeSchema,
        }),
      ),
    ),
  deleteApiLibrariesIdIssues: oc
    .route({
      method: 'DELETE',
      path: '/api/libraries/{id}/issues',
      tags: ['Libraries'],
      summary: 'Delete items with issues in a library.',
      description:
        'Delete all items with issues in a library by library ID on the server. This only removes the items from the ABS database and does not delete media files.',
      successDescription: 'deleteLibraryIssues OK',
    })
    .input(v.object({ id: LibraryIdSchema }))
    .output(v.pipe(v.string(), v.metadata({ examples: ['Issues deleted.'] }))),
  getApiLibrariesIdSeries: oc
    .route({
      method: 'GET',
      path: '/api/libraries/{id}/series',
      tags: ['Libraries'],
      summary: 'Get library series',
      description: 'Get series in a library. Filtering and sorting can be applied.',
      successDescription: 'getLibrarySeries OK',
    })
    .input(
      v.object({
        id: LibraryIdSchema,
        limit: v.optional(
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
        sort: v.optional(
          v.optional(
            v.picklist([
              'name',
              'numBooks',
              'totalDuration',
              'addedAt',
              'lastBookAdded',
              'lastBookUpdated',
            ]),
            'name',
          ),
        ),
        desc: v.optional(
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
        filter: v.optional(v.string()),
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          results: v.array(SeriesBooksSchema),
          total: TotalSchema,
          limit: LimitSchema,
          page: PageSchema,
          sortBy: SortBySchema,
          sortDesc: SortDescSchema,
          filterBy: FilterBySchema,
          minified: MinifiedSchema,
          include: LibraryIncludeSchema,
        }),
      ),
    ),
  getApiLibrariesIdSeriesSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/libraries/{id}/series/{seriesId}',
      tags: ['Libraries'],
      summary: 'Get single series in library',
      description:
        'Get a single series in a library by ID on server. This endpoint is deprecated and `/api/series/{id}` should be used instead.',
      deprecated: true,
      successDescription: 'getLibrarySeriesById OK',
    })
    .input(
      v.object({
        id: LibraryIdSchema,
        seriesId: SeriesIdSchema,
        limit: v.optional(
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
        sort: v.optional(
          v.optional(
            v.picklist([
              'name',
              'numBooks',
              'totalDuration',
              'addedAt',
              'lastBookAdded',
              'lastBookUpdated',
            ]),
            'name',
          ),
        ),
        desc: v.optional(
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
        filter: v.optional(v.string()),
        minified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(SeriesWithProgressAndRSSSchema),
  getApiNotifications: oc
    .route({
      method: 'GET',
      path: '/api/notifications',
      tags: ['Notification'],
      summary: 'Get notification settings',
      description: 'Get all Apprise notification events and notification settings for server.',
      successDescription: 'Success',
    })
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ events: v.array(NotificationEventSchema) })),
          settings: NotificationSettingsSchema,
        }),
      ),
    ),
  postApiNotifications: oc
    .route({
      method: 'POST',
      path: '/api/notifications',
      tags: ['Notification'],
      summary: 'Create notification settings',
      description: 'Create or update Notification settings.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        libraryId: v.optional(LibraryIdNullableSchema),
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        enabled: v.optional(EnabledSchema),
        type: v.optional(NotificationTypeSchema),
      }),
    )
    .output(v.partial(v.object({ settings: NotificationSettingsSchema }))),
  patchApiNotifications: oc
    .route({
      method: 'PATCH',
      path: '/api/notifications',
      tags: ['Notification'],
      summary: 'Update select notification settings',
      description:
        'Update the URL, max failed attempts, and maximum notifications that can be queued for Apprise.',
      successDescription: 'Notification endpoint success.',
    })
    .input(
      v.partial(
        v.object({
          appriseApiUrl: AppriseApiUrlSchema,
          maxFailedAttempts: MaxFailedAttemptsSchema,
          maxNotificationQueue: MaxNotificationQueueSchema,
        }),
      ),
    ),
  getApiNotificationdata: oc
    .route({
      method: 'GET',
      path: '/api/notificationdata',
      tags: ['Notification'],
      summary: 'Get notification event data',
      description: 'Get all Apprise notification event data for the server.',
      successDescription: 'Success',
    })
    .output(v.partial(v.object({ events: v.array(NotificationEventSchema) }))),
  getApiNotificationsTest: oc
    .route({
      method: 'GET',
      path: '/api/notifications/test',
      tags: ['Notification'],
      summary: 'Send general test notification',
      description: 'Send a test notification.',
      successDescription: 'Notification endpoint success.',
    })
    .input(
      v.object({
        fail: v.optional(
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
    ),
  deleteApiNotificationsId: oc
    .route({
      method: 'DELETE',
      path: '/api/notifications/{id}',
      tags: ['Notification'],
      summary: 'Delete a notification',
      description: 'Delete the notification by ID and return the notification settings.',
      successDescription: 'Success',
    })
    .input(v.object({ id: NotificationIdSchema }))
    .output(v.partial(v.object({ settings: NotificationSettingsSchema }))),
  patchApiNotificationsId: oc
    .route({
      method: 'PATCH',
      path: '/api/notifications/{id}',
      tags: ['Notification'],
      summary: 'Update a notification',
      description: 'Update an individual Notification by ID',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: NotificationIdSchema,
        libraryId: v.optional(LibraryIdSchema),
        eventName: v.optional(NotificationEventNameSchema),
        urls: v.optional(UrlsSchema),
        titleTemplate: v.optional(TitleTemplateSchema),
        bodyTemplate: v.optional(BodyTemplateSchema),
        enabled: v.optional(EnabledSchema),
        type: v.optional(NotificationTypeSchema),
      }),
    )
    .output(v.partial(v.object({ settings: NotificationSettingsSchema }))),
  getApiNotificationsIdTest: oc
    .route({
      method: 'GET',
      path: '/api/notifications/{id}/test',
      tags: ['Notification'],
      summary: 'Send a test notification',
      description: 'Send a test to the given notification by ID.',
      successDescription: 'Notification endpoint success.',
    })
    .input(v.object({ id: NotificationIdSchema })),
  postApiPodcasts: oc
    .route({
      method: 'POST',
      path: '/api/podcasts',
      tags: ['Podcasts'],
      summary: 'Create a new podcast',
      successDescription: 'Successfully created a podcast',
    })
    .input(PodcastSchema)
    .output(PodcastSchema),
  postApiPodcastsFeed: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/feed',
      tags: ['Podcasts'],
      summary: 'Get podcast feed',
      successDescription: 'Successfully retrieved podcast feed',
    })
    .input(
      v.partial(
        v.object({ rssFeed: v.pipe(v.string(), v.description('The RSS feed URL of the podcast')) }),
      ),
    )
    .output(v.partial(v.object({ podcast: PodcastSchema }))),
  postApiPodcastsOpmlParse: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/opml/parse',
      tags: ['Podcasts'],
      summary: 'Get feeds from OPML text',
      description: 'Parse OPML text and return an array of feeds',
      successDescription: 'Successfully parsed OPML text and returned feeds',
    })
    .input(v.partial(v.object({ opmlText: v.string() })))
    .output(
      v.partial(
        v.object({
          feeds: v.array(v.partial(v.object({ title: v.string(), feedUrl: v.string() }))),
        }),
      ),
    ),
  postApiPodcastsOpmlCreate: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/opml/create',
      tags: ['Podcasts'],
      summary: 'Bulk create podcasts from OPML feed URLs',
      successDescription: 'Successfully created podcasts from feed URLs',
    })
    .input(
      v.partial(
        v.object({
          feeds: v.array(v.string()),
          libraryId: LibraryIdSchema,
          folderId: FolderIdSchema,
          autoDownloadEpisodes: AutoDownloadEpisodesSchema,
        }),
      ),
    ),
  getApiPodcastsIdChecknew: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/checknew',
      tags: ['Podcasts'],
      summary: 'Check and download new episodes',
      successDescription: 'Successfully checked and downloaded new episodes',
    })
    .input(
      v.object({
        id: PodcastIdSchema,
        limit: v.optional(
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
    .output(v.partial(v.object({ episodes: v.array(PodcastEpisodeSchema) }))),
  getApiPodcastsIdClearQueue: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/clear-queue',
      tags: ['Podcasts'],
      summary: 'Clear episode download queue',
      successDescription: 'Successfully cleared download queue',
    })
    .input(v.object({ id: PodcastIdSchema })),
  getApiPodcastsIdDownloads: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/downloads',
      tags: ['Podcasts'],
      summary: 'Get episode downloads',
      successDescription: 'Successfully retrieved episode downloads',
    })
    .input(v.object({ id: PodcastIdSchema }))
    .output(v.partial(v.object({ downloads: v.array(PodcastEpisodeSchema) }))),
  getApiPodcastsIdSearchEpisode: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/search-episode',
      tags: ['Podcasts'],
      summary: 'Find episode by title',
      successDescription: 'Successfully found episodes',
    })
    .input(v.object({ id: PodcastIdSchema, title: v.string() }))
    .output(v.partial(v.object({ episodes: v.array(PodcastEpisodeSchema) }))),
  postApiPodcastsIdDownloadEpisodes: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/{id}/download-episodes',
      tags: ['Podcasts'],
      summary: 'Download podcast episodes',
      successDescription: 'Successfully started episode download',
    })
    .input(v.object({ id: PodcastIdSchema })),
  postApiPodcastsIdMatchEpisodes: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/{id}/match-episodes',
      tags: ['Podcasts'],
      summary: 'Quick match podcast episodes',
      successDescription: 'Successfully matched episodes',
    })
    .input(v.object({ id: PodcastIdSchema, override: v.optional(v.string()) }))
    .output(v.partial(v.object({ numEpisodesUpdated: v.pipe(v.number(), v.integer()) }))),
  getApiPodcastsIdEpisodeEpisodeId: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/episode/{episodeId}',
      tags: ['Podcasts'],
      summary: 'Get a specific podcast episode',
      successDescription: 'Successfully retrieved episode',
    })
    .input(v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }))
    .output(PodcastEpisodeSchema),
  deleteApiPodcastsIdEpisodeEpisodeId: oc
    .route({
      method: 'DELETE',
      path: '/api/podcasts/{id}/episode/{episodeId}',
      tags: ['Podcasts'],
      summary: 'Remove a podcast episode',
      successDescription: 'Successfully removed episode',
    })
    .input(
      v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema, hard: v.optional(v.string()) }),
    )
    .output(PodcastSchema),
  patchApiPodcastsIdEpisodeEpisodeId: oc
    .route({
      method: 'PATCH',
      path: '/api/podcasts/{id}/episode/{episodeId}',
      tags: ['Podcasts'],
      summary: 'Update a podcast episode',
      successDescription: 'Successfully updated episode',
    })
    .input(v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }))
    .output(PodcastSchema),
  getApiSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/series/{id}',
      tags: ['Series'],
      summary: 'Get series',
      description: 'Get a series by ID.',
    })
    .input(
      v.object({
        id: SeriesIdSchema,
        include: v.optional(
          v.pipe(
            v.picklist(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress']),
            v.description('A comma separated list of what to include with the series.'),
            v.metadata({ examples: ['progress,rssfeed'] }),
          ),
        ),
      }),
    )
    .output(SeriesWithProgressAndRSSSchema),
  patchApiSeriesId: oc
    .route({
      method: 'PATCH',
      path: '/api/series/{id}',
      tags: ['Series'],
      summary: 'Update series',
      description: 'Update a series by ID.',
    })
    .input(
      v.object({
        id: SeriesIdSchema,
        name: v.optional(SeriesNameSchema),
        description: v.optional(SeriesDescriptionSchema),
      }),
    )
    .output(SeriesSchema),
}
