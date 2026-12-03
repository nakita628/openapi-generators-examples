import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AnnotationSchema,
  AnnotationsSchema,
  AnnotationsSummarySchema,
  AnnotationsdataSchema,
  BooksAnnotationsRangeSchema,
  BooksCloudloadingResourceSchema,
  BooksVolumesRecommendedRateResponseSchema,
  BookshelfSchema,
  BookshelvesSchema,
  CategorySchema,
  DictionaryAnnotationdataSchema,
  DiscoveryclustersSchema,
  DownloadAccessesSchema,
  EmptySchema,
  FamilyInfoSchema,
  LayersummariesSchema,
  LayersummarySchema,
  MetadataSchema,
  NotificationSchema,
  OffersSchema,
  ReadingPositionSchema,
  RequestAccessDataSchema,
  SeriesSchema,
  SeriesmembershipSchema,
  UsersettingsSchema,
  Volume2Schema,
  VolumeSchema,
  VolumeannotationSchema,
  VolumeannotationsSchema,
  VolumesSchema,
} from './components'

export const contract = {
  postBooksV1CloudloadingAddBook: oc
    .route({
      method: 'POST',
      path: '/books/v1/cloudloading/addBook',
      tags: ['cloudloading'],
      description: 'Add a user-upload volume and triggers processing.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        drive_document_id: v.optional(v.string()),
        mime_type: v.optional(v.string()),
        name: v.optional(v.string()),
        upload_client_token: v.optional(v.string()),
      }),
    )
    .output(BooksCloudloadingResourceSchema),
  postBooksV1CloudloadingDeleteBook: oc
    .route({
      method: 'POST',
      path: '/books/v1/cloudloading/deleteBook',
      tags: ['cloudloading'],
      description: 'Remove the book and its contents',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        volumeId: v.string(),
      }),
    )
    .output(EmptySchema),
  postBooksV1CloudloadingUpdateBook: oc
    .route({
      method: 'POST',
      path: '/books/v1/cloudloading/updateBook',
      tags: ['cloudloading'],
      description: 'Updates a user-upload volume.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        author: v.optional(v.string()),
        processingState: v.optional(v.string()),
        title: v.optional(v.string()),
        volumeId: v.optional(v.string()),
      }),
    )
    .output(BooksCloudloadingResourceSchema),
  getBooksV1DictionaryListOfflineMetadata: oc
    .route({
      method: 'GET',
      path: '/books/v1/dictionary/listOfflineMetadata',
      tags: ['dictionary'],
      description: 'Returns a list of offline dictionary metadata available',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cpksver: v.string(),
      }),
    )
    .output(MetadataSchema),
  getBooksV1FamilysharingGetFamilyInfo: oc
    .route({
      method: 'GET',
      path: '/books/v1/familysharing/getFamilyInfo',
      tags: ['familysharing'],
      description: 'Gets information regarding the family that the user is part of.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(FamilyInfoSchema),
  postBooksV1FamilysharingShare: oc
    .route({
      method: 'POST',
      path: '/books/v1/familysharing/share',
      tags: ['familysharing'],
      description:
        "Initiates sharing of the content with the user's family. Empty response indicates success.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        docId: v.optional(v.string()),
        source: v.optional(v.string()),
        volumeId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postBooksV1FamilysharingUnshare: oc
    .route({
      method: 'POST',
      path: '/books/v1/familysharing/unshare',
      tags: ['familysharing'],
      description:
        "Initiates revoking content that has already been shared with the user's family. Empty response indicates success.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        docId: v.optional(v.string()),
        source: v.optional(v.string()),
        volumeId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getBooksV1MyconfigGetUserSettings: oc
    .route({
      method: 'GET',
      path: '/books/v1/myconfig/getUserSettings',
      tags: ['myconfig'],
      description: 'Gets the current settings for the user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(UsersettingsSchema),
  postBooksV1MyconfigReleaseDownloadAccess: oc
    .route({
      method: 'POST',
      path: '/books/v1/myconfig/releaseDownloadAccess',
      tags: ['myconfig'],
      description: 'Release downloaded content access restriction.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cpksver: v.string(),
        volumeIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(DownloadAccessesSchema),
  postBooksV1MyconfigRequestAccess: oc
    .route({
      method: 'POST',
      path: '/books/v1/myconfig/requestAccess',
      tags: ['myconfig'],
      description: 'Request concurrent and download access restrictions.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cpksver: v.string(),
        nonce: v.string(),
        source: v.string(),
        volumeId: v.string(),
        licenseTypes: v.optional(
          v.picklist(['LICENSE_TYPES_UNDEFINED', 'BOTH', 'CONCURRENT', 'DOWNLOAD']),
        ),
        locale: v.optional(v.string()),
      }),
    )
    .output(RequestAccessDataSchema),
  postBooksV1MyconfigSyncVolumeLicenses: oc
    .route({
      method: 'POST',
      path: '/books/v1/myconfig/syncVolumeLicenses',
      tags: ['myconfig'],
      description:
        'Request downloaded content access for specified volumes on the My eBooks shelf.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cpksver: v.string(),
        nonce: v.string(),
        source: v.string(),
        features: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['FEATURES_UNDEFINED', 'RENTALS'])),
          ),
        ),
        includeNonComicsSeries: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        locale: v.optional(v.string()),
        showPreorders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        volumeIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(VolumesSchema),
  postBooksV1MyconfigUpdateUserSettings: oc
    .route({
      method: 'POST',
      path: '/books/v1/myconfig/updateUserSettings',
      tags: ['myconfig'],
      description:
        'Sets the settings for the user. If a sub-object is specified, it will overwrite the existing sub-object stored in the server. Unspecified sub-objects will retain the existing value.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        kind: v.optional(v.pipe(v.string(), v.description('Resource type.'))),
        notesExport: v.optional(
          v.pipe(
            v.partial(v.object({ folderName: v.string(), isEnabled: v.boolean() })),
            v.description('User settings in sub-objects, each for different purposes.'),
          ),
        ),
        notification: v.optional(
          v.partial(
            v.object({
              matchMyInterests: v.partial(v.object({ opted_state: v.string() })),
              moreFromAuthors: v.partial(v.object({ opted_state: v.string() })),
              moreFromSeries: v.partial(v.object({ opted_state: v.string() })),
              priceDrop: v.partial(v.object({ opted_state: v.string() })),
              rewardExpirations: v.partial(v.object({ opted_state: v.string() })),
            }),
          ),
        ),
      }),
    )
    .output(UsersettingsSchema),
  getBooksV1MylibraryAnnotations: oc
    .route({
      method: 'GET',
      path: '/books/v1/mylibrary/annotations',
      tags: ['mylibrary'],
      description: 'Retrieves a list of annotations, possibly filtered.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contentVersion: v.optional(v.string()),
        layerId: v.optional(v.string()),
        layerIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 40 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(40),
          ),
        ),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.string()),
        updatedMax: v.optional(v.string()),
        updatedMin: v.optional(v.string()),
        volumeId: v.optional(v.string()),
      }),
    )
    .output(AnnotationsSchema),
  postBooksV1MylibraryAnnotations: oc
    .route({
      method: 'POST',
      path: '/books/v1/mylibrary/annotations',
      tags: ['mylibrary'],
      description: 'Inserts a new annotation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        annotationId: v.optional(v.string()),
        country: v.optional(v.string()),
        showOnlySummaryInResponse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.string()),
        afterSelectedText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
        ),
        beforeSelectedText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
        ),
        clientVersionRanges: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation sent by client.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version the client sent in.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation sent by client.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation sent by client.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation sent by client.'),
                ),
              }),
            ),
            v.description('Selection ranges sent from the client.'),
          ),
        ),
        created: v.optional(
          v.pipe(v.string(), v.description('Timestamp for the created time of this annotation.')),
        ),
        currentVersionRanges: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation for version above.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version applicable to ranges below.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation for version above.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation for version above.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation for version above.'),
                ),
              }),
            ),
            v.description('Selection ranges for the most recent content version.'),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('User-created data for this annotation.')),
        ),
        deleted: v.optional(
          v.pipe(v.boolean(), v.description('Indicates that this annotation is deleted.')),
        ),
        highlightStyle: v.optional(
          v.pipe(v.string(), v.description('The highlight style for this annotation.')),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Id of this annotation, in the form of a GUID.')),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('Resource type.'))),
        layerId: v.optional(v.pipe(v.string(), v.description('The layer this annotation is for.'))),
        layerSummary: v.optional(
          v.partial(
            v.object({
              allowedCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Maximum allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
              limitType: v.pipe(
                v.string(),
                v.description(
                  'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
                ),
              ),
              remainingCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Remaining allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
            }),
          ),
        ),
        pageIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Pages that this annotation spans.')),
        ),
        selectedText: v.optional(v.pipe(v.string(), v.description('Excerpt from the volume.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('URL to this resource.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp for the last time this annotation was modified.'),
          ),
        ),
        volumeId: v.optional(
          v.pipe(v.string(), v.description('The volume that this annotation belongs to.')),
        ),
      }),
    )
    .output(AnnotationSchema),
  postBooksV1MylibraryAnnotationsSummary: oc
    .route({
      method: 'POST',
      path: '/books/v1/mylibrary/annotations/summary',
      tags: ['mylibrary'],
      description: 'Gets the summary of specified layers.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        layerIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        volumeId: v.string(),
        source: v.optional(v.string()),
      }),
    )
    .output(AnnotationsSummarySchema),
  putBooksV1MylibraryAnnotationsAnnotationId: oc
    .route({
      method: 'PUT',
      path: '/books/v1/mylibrary/annotations/{annotationId}',
      tags: ['mylibrary'],
      description: 'Updates an existing annotation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        annotationId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
        afterSelectedText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
        ),
        beforeSelectedText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            ),
          ),
        ),
        clientVersionRanges: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation sent by client.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version the client sent in.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation sent by client.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation sent by client.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation sent by client.'),
                ),
              }),
            ),
            v.description('Selection ranges sent from the client.'),
          ),
        ),
        created: v.optional(
          v.pipe(v.string(), v.description('Timestamp for the created time of this annotation.')),
        ),
        currentVersionRanges: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in CFI format for this annotation for version above.'),
                ),
                contentVersion: v.pipe(
                  v.string(),
                  v.description('Content version applicable to ranges below.'),
                ),
                gbImageRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB image format for this annotation for version above.'),
                ),
                gbTextRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in GB text format for this annotation for version above.'),
                ),
                imageCfiRange: v.pipe(
                  BooksAnnotationsRangeSchema,
                  v.description('Range in image CFI format for this annotation for version above.'),
                ),
              }),
            ),
            v.description('Selection ranges for the most recent content version.'),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('User-created data for this annotation.')),
        ),
        deleted: v.optional(
          v.pipe(v.boolean(), v.description('Indicates that this annotation is deleted.')),
        ),
        highlightStyle: v.optional(
          v.pipe(v.string(), v.description('The highlight style for this annotation.')),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Id of this annotation, in the form of a GUID.')),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('Resource type.'))),
        layerId: v.optional(v.pipe(v.string(), v.description('The layer this annotation is for.'))),
        layerSummary: v.optional(
          v.partial(
            v.object({
              allowedCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Maximum allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
              limitType: v.pipe(
                v.string(),
                v.description(
                  'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
                ),
              ),
              remainingCharacterCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Remaining allowed characters on this layer, especially for the "copy" layer.',
                ),
              ),
            }),
          ),
        ),
        pageIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Pages that this annotation spans.')),
        ),
        selectedText: v.optional(v.pipe(v.string(), v.description('Excerpt from the volume.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('URL to this resource.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp for the last time this annotation was modified.'),
          ),
        ),
        volumeId: v.optional(
          v.pipe(v.string(), v.description('The volume that this annotation belongs to.')),
        ),
      }),
    )
    .output(AnnotationSchema),
  deleteBooksV1MylibraryAnnotationsAnnotationId: oc
    .route({
      method: 'DELETE',
      path: '/books/v1/mylibrary/annotations/{annotationId}',
      tags: ['mylibrary'],
      description: 'Deletes an annotation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        annotationId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getBooksV1MylibraryBookshelves: oc
    .route({
      method: 'GET',
      path: '/books/v1/mylibrary/bookshelves',
      tags: ['mylibrary'],
      description: 'Retrieves a list of bookshelves belonging to the authenticated user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(BookshelvesSchema),
  getBooksV1MylibraryBookshelvesShelf: oc
    .route({
      method: 'GET',
      path: '/books/v1/mylibrary/bookshelves/{shelf}',
      tags: ['mylibrary'],
      description:
        'Retrieves metadata for a specific bookshelf belonging to the authenticated user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(BookshelfSchema),
  postBooksV1MylibraryBookshelvesShelfAddVolume: oc
    .route({
      method: 'POST',
      path: '/books/v1/mylibrary/bookshelves/{shelf}/addVolume',
      tags: ['mylibrary'],
      description: 'Adds a volume to a bookshelf.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        volumeId: v.string(),
        reason: v.optional(
          v.picklist(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING']),
        ),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postBooksV1MylibraryBookshelvesShelfClearVolumes: oc
    .route({
      method: 'POST',
      path: '/books/v1/mylibrary/bookshelves/{shelf}/clearVolumes',
      tags: ['mylibrary'],
      description: 'Clears all volumes from a bookshelf.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postBooksV1MylibraryBookshelvesShelfMoveVolume: oc
    .route({
      method: 'POST',
      path: '/books/v1/mylibrary/bookshelves/{shelf}/moveVolume',
      tags: ['mylibrary'],
      description: 'Moves a volume within a bookshelf.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        volumeId: v.string(),
        volumePosition: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postBooksV1MylibraryBookshelvesShelfRemoveVolume: oc
    .route({
      method: 'POST',
      path: '/books/v1/mylibrary/bookshelves/{shelf}/removeVolume',
      tags: ['mylibrary'],
      description: 'Removes a volume from a bookshelf.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        volumeId: v.string(),
        reason: v.optional(v.picklist(['REASON_UNDEFINED', 'ONBOARDING'])),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getBooksV1MylibraryBookshelvesShelfVolumes: oc
    .route({
      method: 'GET',
      path: '/books/v1/mylibrary/bookshelves/{shelf}/volumes',
      tags: ['mylibrary'],
      description: 'Gets volume information for volumes on a bookshelf.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        country: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        projection: v.optional(v.picklist(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
        q: v.optional(v.string()),
        showPreorders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.string()),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(VolumesSchema),
  getBooksV1MylibraryReadingpositionsVolumeId: oc
    .route({
      method: 'GET',
      path: '/books/v1/mylibrary/readingpositions/{volumeId}',
      tags: ['mylibrary'],
      description: 'Retrieves my reading position information for a volume.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contentVersion: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(ReadingPositionSchema),
  postBooksV1MylibraryReadingpositionsVolumeIdSetPosition: oc
    .route({
      method: 'POST',
      path: '/books/v1/mylibrary/readingpositions/{volumeId}/setPosition',
      tags: ['mylibrary'],
      description: 'Sets my reading position information for a volume.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        position: v.string(),
        timestamp: v.string(),
        action: v.optional(
          v.picklist([
            'ACTION_UNDEFINED',
            'bookmark',
            'chapter',
            'next-page',
            'prev-page',
            'scroll',
            'search',
          ]),
        ),
        contentVersion: v.optional(v.string()),
        deviceCookie: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getBooksV1NotificationGet: oc
    .route({
      method: 'GET',
      path: '/books/v1/notification/get',
      tags: ['notification'],
      description: 'Returns notification details for a given notification id.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        notification_id: v.string(),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(NotificationSchema),
  getBooksV1OnboardingListCategories: oc
    .route({
      method: 'GET',
      path: '/books/v1/onboarding/listCategories',
      tags: ['onboarding'],
      description: 'List categories for onboarding experience.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        locale: v.optional(v.string()),
      }),
    )
    .output(CategorySchema),
  getBooksV1OnboardingListCategoryVolumes: oc
    .route({
      method: 'GET',
      path: '/books/v1/onboarding/listCategoryVolumes',
      tags: ['onboarding'],
      description: 'List available volumes under categories for onboarding experience.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        categoryId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        locale: v.optional(v.string()),
        maxAllowedMaturityRating: v.optional(
          v.picklist(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(Volume2Schema),
  getBooksV1PersonalizedstreamGet: oc
    .route({
      method: 'GET',
      path: '/books/v1/personalizedstream/get',
      tags: ['personalizedstream'],
      description: 'Returns a stream of personalized book clusters',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        locale: v.optional(v.string()),
        maxAllowedMaturityRating: v.optional(
          v.picklist(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
        ),
        source: v.optional(v.string()),
      }),
    )
    .output(DiscoveryclustersSchema),
  postBooksV1PromoofferAccept: oc
    .route({
      method: 'POST',
      path: '/books/v1/promooffer/accept',
      tags: ['promooffer'],
      description: 'Accepts the promo offer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        androidId: v.optional(v.string()),
        device: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        model: v.optional(v.string()),
        offerId: v.optional(v.string()),
        product: v.optional(v.string()),
        serial: v.optional(v.string()),
        volumeId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postBooksV1PromoofferDismiss: oc
    .route({
      method: 'POST',
      path: '/books/v1/promooffer/dismiss',
      tags: ['promooffer'],
      description: 'Marks the promo offer as dismissed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        androidId: v.optional(v.string()),
        device: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        model: v.optional(v.string()),
        offerId: v.optional(v.string()),
        product: v.optional(v.string()),
        serial: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getBooksV1PromoofferGet: oc
    .route({
      method: 'GET',
      path: '/books/v1/promooffer/get',
      tags: ['promooffer'],
      description: 'Returns a list of promo offers available to the user',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        androidId: v.optional(v.string()),
        device: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        model: v.optional(v.string()),
        product: v.optional(v.string()),
        serial: v.optional(v.string()),
      }),
    )
    .output(OffersSchema),
  getBooksV1SeriesGet: oc
    .route({
      method: 'GET',
      path: '/books/v1/series/get',
      tags: ['series'],
      description: 'Returns Series metadata for the given series ids.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        series_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(SeriesSchema),
  getBooksV1SeriesMembershipGet: oc
    .route({
      method: 'GET',
      path: '/books/v1/series/membership/get',
      tags: ['series'],
      description: 'Returns Series membership data given the series id.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        series_id: v.string(),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(SeriesmembershipSchema),
  getBooksV1UsersUserIdBookshelves: oc
    .route({
      method: 'GET',
      path: '/books/v1/users/{userId}/bookshelves',
      tags: ['bookshelves'],
      description: 'Retrieves a list of public bookshelves for the specified user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(BookshelvesSchema),
  getBooksV1UsersUserIdBookshelvesShelf: oc
    .route({
      method: 'GET',
      path: '/books/v1/users/{userId}/bookshelves/{shelf}',
      tags: ['bookshelves'],
      description: 'Retrieves metadata for a specific bookshelf for the specified user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        userId: v.string(),
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(BookshelfSchema),
  getBooksV1UsersUserIdBookshelvesShelfVolumes: oc
    .route({
      method: 'GET',
      path: '/books/v1/users/{userId}/bookshelves/{shelf}/volumes',
      tags: ['bookshelves'],
      description: 'Retrieves volumes in a specific bookshelf for the specified user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        userId: v.string(),
        shelf: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        showPreorders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.string()),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(VolumesSchema),
  getBooksV1Volumes: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes',
      tags: ['volumes'],
      description: 'Performs a book search.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        q: v.string(),
        download: v.optional(v.picklist(['DOWNLOAD_UNDEFINED', 'EPUB'])),
        filter: v.optional(
          v.picklist([
            'FILTER_UNDEFINED',
            'ebooks',
            'free-ebooks',
            'full',
            'paid-ebooks',
            'partial',
          ]),
        ),
        langRestrict: v.optional(v.string()),
        libraryRestrict: v.optional(
          v.picklist(['LIBRARY_RESTRICT_UNDEFINED', 'my-library', 'no-restrict']),
        ),
        maxAllowedMaturityRating: v.optional(
          v.picklist(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 40 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(40),
          ),
        ),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNDEFINED', 'newest', 'relevance'])),
        partner: v.optional(v.string()),
        printType: v.optional(v.picklist(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES'])),
        projection: v.optional(v.picklist(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
        showPreorders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.string()),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(VolumesSchema),
  getBooksV1VolumesMybooks: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/mybooks',
      tags: ['volumes'],
      description: 'Return a list of books in My Library.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        acquireMethod: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ACQUIRE_METHOD_UNDEFINED',
                'FAMILY_SHARED',
                'PREORDERED',
                'PREVIOUSLY_RENTED',
                'PUBLIC_DOMAIN',
                'PURCHASED',
                'RENTED',
                'SAMPLE',
                'UPLOADED',
              ]),
            ),
          ),
        ),
        country: v.optional(v.string()),
        locale: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        processingState: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          ),
        ),
        source: v.optional(v.string()),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(VolumesSchema),
  getBooksV1VolumesRecommended: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/recommended',
      tags: ['volumes'],
      description: 'Return a list of recommended books for the current user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        locale: v.optional(v.string()),
        maxAllowedMaturityRating: v.optional(
          v.picklist(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
        ),
        source: v.optional(v.string()),
      }),
    )
    .output(VolumesSchema),
  postBooksV1VolumesRecommendedRate: oc
    .route({
      method: 'POST',
      path: '/books/v1/volumes/recommended/rate',
      tags: ['volumes'],
      description: 'Rate a recommended book for the current user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        rating: v.picklist(['RATING_UNDEFINED', 'HAVE_IT', 'NOT_INTERESTED']),
        volumeId: v.string(),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(BooksVolumesRecommendedRateResponseSchema),
  getBooksV1VolumesUseruploaded: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/useruploaded',
      tags: ['volumes'],
      description: 'Return a list of books uploaded by the current user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        locale: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 40 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(40),
          ),
        ),
        processingState: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          ),
        ),
        source: v.optional(v.string()),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        volumeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(VolumesSchema),
  getBooksV1VolumesVolumeId: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}',
      tags: ['volumes'],
      description: 'Gets volume information for a single volume.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        country: v.optional(v.string()),
        includeNonComicsSeries: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partner: v.optional(v.string()),
        projection: v.optional(v.picklist(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
        source: v.optional(v.string()),
        user_library_consistent_read: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(VolumeSchema),
  getBooksV1VolumesVolumeIdAssociated: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}/associated',
      tags: ['volumes'],
      description: 'Return a list of associated books.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        association: v.optional(
          v.picklist([
            'ASSOCIATION_UNDEFINED',
            'end-of-sample',
            'end-of-volume',
            'related-for-play',
          ]),
        ),
        locale: v.optional(v.string()),
        maxAllowedMaturityRating: v.optional(
          v.picklist(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
        ),
        source: v.optional(v.string()),
      }),
    )
    .output(VolumesSchema),
  getBooksV1VolumesVolumeIdLayersLayerId: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}/layers/{layerId}',
      tags: ['layers'],
      description: 'Gets the volume annotations for a volume and layer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        layerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contentVersion: v.string(),
        endOffset: v.optional(v.string()),
        endPosition: v.optional(v.string()),
        locale: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(200),
          ),
        ),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: v.optional(v.string()),
        startOffset: v.optional(v.string()),
        startPosition: v.optional(v.string()),
        updatedMax: v.optional(v.string()),
        updatedMin: v.optional(v.string()),
        volumeAnnotationsVersion: v.optional(v.string()),
      }),
    )
    .output(VolumeannotationsSchema),
  getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}/layers/{layerId}/annotations/{annotationId}',
      tags: ['layers'],
      description: 'Gets the volume annotation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        layerId: v.string(),
        annotationId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        locale: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(VolumeannotationSchema),
  getBooksV1VolumesVolumeIdLayersLayerIdData: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}/layers/{layerId}/data',
      tags: ['layers'],
      description: 'Gets the annotation data for a volume and layer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        layerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contentVersion: v.string(),
        annotationDataId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        locale: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(200),
          ),
        ),
        pageToken: v.optional(v.string()),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        source: v.optional(v.string()),
        updatedMax: v.optional(v.string()),
        updatedMin: v.optional(v.string()),
        w: v.optional(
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
    .output(AnnotationsdataSchema),
  getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}/layers/{layerId}/data/{annotationDataId}',
      tags: ['layers'],
      description: 'Gets the annotation data.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        layerId: v.string(),
        annotationDataId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contentVersion: v.string(),
        allowWebDefinitions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        h: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        locale: v.optional(v.string()),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        source: v.optional(v.string()),
        w: v.optional(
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
    .output(DictionaryAnnotationdataSchema),
  getBooksV1VolumesVolumeIdLayersummary: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}/layersummary',
      tags: ['layers'],
      description: 'List the layer summaries for a volume.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contentVersion: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(200),
          ),
        ),
        pageToken: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(LayersummariesSchema),
  getBooksV1VolumesVolumeIdLayersummarySummaryId: oc
    .route({
      method: 'GET',
      path: '/books/v1/volumes/{volumeId}/layersummary/{summaryId}',
      tags: ['layers'],
      description: 'Gets the layer summary for a volume.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        volumeId: v.string(),
        summaryId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contentVersion: v.optional(v.string()),
        source: v.optional(v.string()),
      }),
    )
    .output(LayersummarySchema),
}
