import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ id: AuthorIdSchema, include: z.string().exactOptional() }))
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
    .input(z.object({ id: AuthorIdSchema })),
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
      z.object({
        id: AuthorIdSchema,
        name: AuthorNameSchema.exactOptional(),
        description: AuthorDescriptionSchema.exactOptional(),
        imagePath: AuthorImagePathSchema.exactOptional(),
        asin: AuthorAsinSchema.exactOptional(),
      }),
    )
    .output(z.xor([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema])),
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
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        width: ImageWidthSchema.exactOptional(),
        height: ImageHeightSchema.exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        raw: ImageRawSchema.exactOptional(),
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
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: AuthorIdSchema,
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        width: ImageWidthSchema.exactOptional(),
        height: ImageHeightSchema.exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        raw: ImageRawSchema.exactOptional(),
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
      z.object({
        id: AuthorIdSchema,
        q: AuthorSearchNameSchema.exactOptional(),
        asin: AuthorAsinSchema.exactOptional(),
        region: RegionSchema.exactOptional(),
      }),
    )
    .output(z.xor([AuthorSchema, AuthorUpdatedSchema])),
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
    .input(z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }))
    .output(z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() })),
  postApiEmailsSendEbookToDevice: oc
    .route({
      method: 'POST',
      path: '/api/emails/send-ebook-to-device',
      tags: ['Email'],
      summary: 'Send ebook to device',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        libraryItemId: LibraryItemIdSchema.exactOptional(),
        deviceName: EreaderNameSchema.exactOptional(),
      }),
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
    .output(z.object({ libraries: z.array(LibrarySchema).exactOptional() })),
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
      z.object({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        displayOrder: LibraryDisplayOrderSchema.exactOptional(),
        icon: LibraryIconSchema.exactOptional(),
        mediaType: LibraryMediaTypeSchema.exactOptional(),
        provider: LibraryProviderSchema.exactOptional(),
        settings: LibrarySettingsSchema.exactOptional(),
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
      z.object({
        id: LibraryIdSchema,
        include: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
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
    .input(z.object({ id: LibraryIdSchema }))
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
      z.object({
        id: LibraryIdSchema,
        name: LibraryNameSchema.exactOptional(),
        folders: LibraryFoldersSchema.exactOptional(),
        displayOrder: LibraryDisplayOrderSchema.exactOptional(),
        icon: LibraryIconSchema.exactOptional(),
        mediaType: LibraryMediaTypeSchema.exactOptional(),
        provider: LibraryProviderSchema.exactOptional(),
        settings: LibrarySettingsSchema.exactOptional(),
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
    .input(z.object({ id: LibraryIdSchema }))
    .output(z.object({ authors: z.array(AuthorExpandedSchema).exactOptional() })),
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
      z.object({
        id: LibraryIdSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z.string().default('name').exactOptional(),
        desc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.string().exactOptional(),
        include: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        collapseSeries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z.array(LibraryItemBaseSchema).exactOptional(),
        total: TotalSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        page: PageSchema.exactOptional(),
        sortBy: SortBySchema.exactOptional(),
        sortDesc: SortDescSchema.exactOptional(),
        filterBy: FilterBySchema.exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
        minified: MinifiedSchema.exactOptional(),
        collapseSeries: CollapseSeriesSchema.exactOptional(),
        include: LibraryIncludeSchema.exactOptional(),
      }),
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
    .input(z.object({ id: LibraryIdSchema }))
    .output(z.string().meta({ examples: ['Issues deleted.'] })),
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
      z.object({
        id: LibraryIdSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ])
          .default('name')
          .exactOptional(),
        desc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.string().exactOptional(),
        include: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z.array(SeriesBooksSchema).exactOptional(),
        total: TotalSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        page: PageSchema.exactOptional(),
        sortBy: SortBySchema.exactOptional(),
        sortDesc: SortDescSchema.exactOptional(),
        filterBy: FilterBySchema.exactOptional(),
        minified: MinifiedSchema.exactOptional(),
        include: LibraryIncludeSchema.exactOptional(),
      }),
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
      z.object({
        id: LibraryIdSchema,
        seriesId: SeriesIdSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ])
          .default('name')
          .exactOptional(),
        desc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        include: z.string().exactOptional(),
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
      z.object({
        data: z
          .object({ events: z.array(NotificationEventSchema).exactOptional() })
          .exactOptional(),
        settings: NotificationSettingsSchema.exactOptional(),
      }),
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
      z.object({
        libraryId: LibraryIdNullableSchema.exactOptional(),
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        enabled: EnabledSchema.exactOptional(),
        type: NotificationTypeSchema.exactOptional(),
      }),
    )
    .output(z.object({ settings: NotificationSettingsSchema.exactOptional() })),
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
      z.object({
        appriseApiUrl: AppriseApiUrlSchema.exactOptional(),
        maxFailedAttempts: MaxFailedAttemptsSchema.exactOptional(),
        maxNotificationQueue: MaxNotificationQueueSchema.exactOptional(),
      }),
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
    .output(z.object({ events: z.array(NotificationEventSchema).exactOptional() })),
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
      z.object({
        fail: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ id: NotificationIdSchema }))
    .output(z.object({ settings: NotificationSettingsSchema.exactOptional() })),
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
      z.object({
        id: NotificationIdSchema,
        libraryId: LibraryIdSchema.exactOptional(),
        eventName: NotificationEventNameSchema.exactOptional(),
        urls: UrlsSchema.exactOptional(),
        titleTemplate: TitleTemplateSchema.exactOptional(),
        bodyTemplate: BodyTemplateSchema.exactOptional(),
        enabled: EnabledSchema.exactOptional(),
        type: NotificationTypeSchema.exactOptional(),
      }),
    )
    .output(z.object({ settings: NotificationSettingsSchema.exactOptional() })),
  getApiNotificationsIdTest: oc
    .route({
      method: 'GET',
      path: '/api/notifications/{id}/test',
      tags: ['Notification'],
      summary: 'Send a test notification',
      description: 'Send a test to the given notification by ID.',
      successDescription: 'Notification endpoint success.',
    })
    .input(z.object({ id: NotificationIdSchema })),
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
      z.object({
        rssFeed: z
          .string()
          .meta({ description: 'The RSS feed URL of the podcast' })
          .exactOptional(),
      }),
    )
    .output(z.object({ podcast: PodcastSchema.exactOptional() })),
  postApiPodcastsOpmlParse: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/opml/parse',
      tags: ['Podcasts'],
      summary: 'Get feeds from OPML text',
      description: 'Parse OPML text and return an array of feeds',
      successDescription: 'Successfully parsed OPML text and returned feeds',
    })
    .input(z.object({ opmlText: z.string().exactOptional() }))
    .output(
      z.object({
        feeds: z
          .array(
            z.object({ title: z.string().exactOptional(), feedUrl: z.string().exactOptional() }),
          )
          .exactOptional(),
      }),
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
      z.object({
        feeds: z.array(z.string()).exactOptional(),
        libraryId: LibraryIdSchema.exactOptional(),
        folderId: FolderIdSchema.exactOptional(),
        autoDownloadEpisodes: AutoDownloadEpisodesSchema.exactOptional(),
      }),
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
      z.object({
        id: PodcastIdSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() })),
  getApiPodcastsIdClearQueue: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/clear-queue',
      tags: ['Podcasts'],
      summary: 'Clear episode download queue',
      successDescription: 'Successfully cleared download queue',
    })
    .input(z.object({ id: PodcastIdSchema })),
  getApiPodcastsIdDownloads: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/downloads',
      tags: ['Podcasts'],
      summary: 'Get episode downloads',
      successDescription: 'Successfully retrieved episode downloads',
    })
    .input(z.object({ id: PodcastIdSchema }))
    .output(z.object({ downloads: z.array(PodcastEpisodeSchema).exactOptional() })),
  getApiPodcastsIdSearchEpisode: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/search-episode',
      tags: ['Podcasts'],
      summary: 'Find episode by title',
      successDescription: 'Successfully found episodes',
    })
    .input(z.object({ id: PodcastIdSchema, title: z.string() }))
    .output(z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() })),
  postApiPodcastsIdDownloadEpisodes: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/{id}/download-episodes',
      tags: ['Podcasts'],
      summary: 'Download podcast episodes',
      successDescription: 'Successfully started episode download',
    })
    .input(z.object({ id: PodcastIdSchema })),
  postApiPodcastsIdMatchEpisodes: oc
    .route({
      method: 'POST',
      path: '/api/podcasts/{id}/match-episodes',
      tags: ['Podcasts'],
      summary: 'Quick match podcast episodes',
      successDescription: 'Successfully matched episodes',
    })
    .input(z.object({ id: PodcastIdSchema, override: z.string().exactOptional() }))
    .output(z.object({ numEpisodesUpdated: z.int().exactOptional() })),
  getApiPodcastsIdEpisodeEpisodeId: oc
    .route({
      method: 'GET',
      path: '/api/podcasts/{id}/episode/{episodeId}',
      tags: ['Podcasts'],
      summary: 'Get a specific podcast episode',
      successDescription: 'Successfully retrieved episode',
    })
    .input(z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }))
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
      z.object({
        id: PodcastIdSchema,
        episodeId: PodcastIdSchema,
        hard: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }))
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
      z.object({
        id: SeriesIdSchema,
        include: z
          .enum(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress'])
          .meta({
            description: 'A comma separated list of what to include with the series.',
            examples: ['progress,rssfeed'],
          })
          .exactOptional(),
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
      z.object({
        id: SeriesIdSchema,
        name: SeriesNameSchema.exactOptional(),
        description: SeriesDescriptionSchema.exactOptional(),
      }),
    )
    .output(SeriesSchema),
}
