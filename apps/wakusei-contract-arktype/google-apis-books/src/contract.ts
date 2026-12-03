import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'drive_document_id?': type('string'),
        'mime_type?': type('string'),
        'name?': type('string'),
        'upload_client_token?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        volumeId: type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'author?': type('string'),
        'processingState?': type('string'),
        'title?': type('string'),
        'volumeId?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        cpksver: type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'docId?': type('string'),
        'source?': type('string'),
        'volumeId?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'docId?': type('string'),
        'source?': type('string'),
        'volumeId?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'country?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        cpksver: type('string'),
        volumeIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': type('string'),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        cpksver: type('string'),
        nonce: type('string'),
        source: type('string'),
        volumeId: type('string'),
        'licenseTypes?': type("'LICENSE_TYPES_UNDEFINED' | 'BOTH' | 'CONCURRENT' | 'DOWNLOAD'"),
        'locale?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        cpksver: type('string'),
        nonce: type('string'),
        source: type('string'),
        'features?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'FEATURES_UNDEFINED' | 'RENTALS'").array(),
        ),
        'includeNonComicsSeries?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'locale?': type('string'),
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'volumeIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'kind?': type('string').describe('Resource type.'),
        'notesExport?': type({ 'folderName?': 'string', 'isEnabled?': 'boolean' }).describe(
          'User settings in sub-objects, each for different purposes.',
        ),
        'notification?': type({
          'matchMyInterests?': type({ 'opted_state?': 'string' }),
          'moreFromAuthors?': type({ 'opted_state?': 'string' }),
          'moreFromSeries?': type({ 'opted_state?': 'string' }),
          'priceDrop?': type({ 'opted_state?': 'string' }),
          'rewardExpirations?': type({ 'opted_state?': 'string' }),
        }),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contentVersion?': type('string'),
        'layerId?': type('string'),
        'layerIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 40'),
        'pageToken?': type('string'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': type('string'),
        'updatedMax?': type('string'),
        'updatedMin?': type('string'),
        'volumeId?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'annotationId?': type('string'),
        'country?': type('string'),
        'showOnlySummaryInResponse?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'source?': type('string'),
        'afterSelectedText?': type('string').describe(
          'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'beforeSelectedText?': type('string').describe(
          'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'clientVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation sent by client.',
          ),
          'contentVersion?': type('string').describe('Content version the client sent in.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation sent by client.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation sent by client.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation sent by client.',
          ),
        }).describe('Selection ranges sent from the client.'),
        'created?': type('string').describe('Timestamp for the created time of this annotation.'),
        'currentVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation for version above.',
          ),
          'contentVersion?': type('string').describe('Content version applicable to ranges below.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation for version above.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation for version above.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation for version above.',
          ),
        }).describe('Selection ranges for the most recent content version.'),
        'data?': type('string').describe('User-created data for this annotation.'),
        'deleted?': type('boolean').describe('Indicates that this annotation is deleted.'),
        'highlightStyle?': type('string').describe('The highlight style for this annotation.'),
        'id?': type('string').describe('Id of this annotation, in the form of a GUID.'),
        'kind?': type('string').describe('Resource type.'),
        'layerId?': type('string').describe('The layer this annotation is for.'),
        'layerSummary?': type({
          'allowedCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum allowed characters on this layer, especially for the "copy" layer.'),
          'limitType?': type('string').describe(
            'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
          ),
          'remainingCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Remaining allowed characters on this layer, especially for the "copy" layer.',
          ),
        }),
        'pageIds?': type('string[]').describe('Pages that this annotation spans.'),
        'selectedText?': type('string').describe('Excerpt from the volume.'),
        'selfLink?': type('string').describe('URL to this resource.'),
        'updated?': type('string').describe(
          'Timestamp for the last time this annotation was modified.',
        ),
        'volumeId?': type('string').describe('The volume that this annotation belongs to.'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        layerIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        volumeId: type('string'),
        'source?': type('string'),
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
      type({
        annotationId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
        'afterSelectedText?': type('string').describe(
          'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'beforeSelectedText?': type('string').describe(
          'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
        'clientVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation sent by client.',
          ),
          'contentVersion?': type('string').describe('Content version the client sent in.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation sent by client.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation sent by client.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation sent by client.',
          ),
        }).describe('Selection ranges sent from the client.'),
        'created?': type('string').describe('Timestamp for the created time of this annotation.'),
        'currentVersionRanges?': type({
          'cfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in CFI format for this annotation for version above.',
          ),
          'contentVersion?': type('string').describe('Content version applicable to ranges below.'),
          'gbImageRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB image format for this annotation for version above.',
          ),
          'gbTextRange?': BooksAnnotationsRangeSchema.describe(
            'Range in GB text format for this annotation for version above.',
          ),
          'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
            'Range in image CFI format for this annotation for version above.',
          ),
        }).describe('Selection ranges for the most recent content version.'),
        'data?': type('string').describe('User-created data for this annotation.'),
        'deleted?': type('boolean').describe('Indicates that this annotation is deleted.'),
        'highlightStyle?': type('string').describe('The highlight style for this annotation.'),
        'id?': type('string').describe('Id of this annotation, in the form of a GUID.'),
        'kind?': type('string').describe('Resource type.'),
        'layerId?': type('string').describe('The layer this annotation is for.'),
        'layerSummary?': type({
          'allowedCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum allowed characters on this layer, especially for the "copy" layer.'),
          'limitType?': type('string').describe(
            'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
          ),
          'remainingCharacterCount?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Remaining allowed characters on this layer, especially for the "copy" layer.',
          ),
        }),
        'pageIds?': type('string[]').describe('Pages that this annotation spans.'),
        'selectedText?': type('string').describe('Excerpt from the volume.'),
        'selfLink?': type('string').describe('URL to this resource.'),
        'updated?': type('string').describe(
          'Timestamp for the last time this annotation was modified.',
        ),
        'volumeId?': type('string').describe('The volume that this annotation belongs to.'),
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
      type({
        annotationId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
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
      type({
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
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
      type({
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        volumeId: type('string'),
        'reason?': type("'REASON_UNDEFINED' | 'IOS_PREX' | 'IOS_SEARCH' | 'ONBOARDING'"),
        'source?': type('string'),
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
      type({
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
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
      type({
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        volumeId: type('string'),
        volumePosition: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string'),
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
      type({
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        volumeId: type('string'),
        'reason?': type("'REASON_UNDEFINED' | 'ONBOARDING'"),
        'source?': type('string'),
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
      type({
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'country?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'projection?': type("'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'"),
        'q?': type('string'),
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': type('string'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        volumeId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contentVersion?': type('string'),
        'source?': type('string'),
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
      type({
        volumeId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        position: type('string'),
        timestamp: type('string'),
        'action?': type(
          "'ACTION_UNDEFINED' | 'bookmark' | 'chapter' | 'next-page' | 'prev-page' | 'scroll' | 'search'",
        ),
        'contentVersion?': type('string'),
        'deviceCookie?': type('string'),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        notification_id: type('string'),
        'locale?': type('string'),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'locale?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'categoryId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': type('string'),
        'maxAllowedMaturityRating?': type(
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'locale?': type('string'),
        'maxAllowedMaturityRating?': type(
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        ),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'androidId?': type('string'),
        'device?': type('string'),
        'manufacturer?': type('string'),
        'model?': type('string'),
        'offerId?': type('string'),
        'product?': type('string'),
        'serial?': type('string'),
        'volumeId?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'androidId?': type('string'),
        'device?': type('string'),
        'manufacturer?': type('string'),
        'model?': type('string'),
        'offerId?': type('string'),
        'product?': type('string'),
        'serial?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'androidId?': type('string'),
        'device?': type('string'),
        'manufacturer?': type('string'),
        'model?': type('string'),
        'product?': type('string'),
        'serial?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        series_id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        series_id: type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_token?': type('string'),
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
      type({
        userId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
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
      type({
        userId: type('string'),
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'source?': type('string'),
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
      type({
        userId: type('string'),
        shelf: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': type('string'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        q: type('string'),
        'download?': type("'DOWNLOAD_UNDEFINED' | 'EPUB'"),
        'filter?': type(
          "'FILTER_UNDEFINED' | 'ebooks' | 'free-ebooks' | 'full' | 'paid-ebooks' | 'partial'",
        ),
        'langRestrict?': type('string'),
        'libraryRestrict?': type("'LIBRARY_RESTRICT_UNDEFINED' | 'my-library' | 'no-restrict'"),
        'maxAllowedMaturityRating?': type(
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 40'),
        'orderBy?': type("'ORDER_BY_UNDEFINED' | 'newest' | 'relevance'"),
        'partner?': type('string'),
        'printType?': type("'PRINT_TYPE_UNDEFINED' | 'ALL' | 'BOOKS' | 'MAGAZINES'"),
        'projection?': type("'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'"),
        'showPreorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': type('string'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'acquireMethod?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ACQUIRE_METHOD_UNDEFINED' | 'FAMILY_SHARED' | 'PREORDERED' | 'PREVIOUSLY_RENTED' | 'PUBLIC_DOMAIN' | 'PURCHASED' | 'RENTED' | 'SAMPLE' | 'UPLOADED'",
          ).array(),
        ),
        'country?': type('string'),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'processingState?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESSING_STATE_UNDEFINED' | 'COMPLETED_FAILED' | 'COMPLETED_SUCCESS' | 'RUNNING'",
          ).array(),
        ),
        'source?': type('string'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'locale?': type('string'),
        'maxAllowedMaturityRating?': type(
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        ),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        rating: type("'RATING_UNDEFINED' | 'HAVE_IT' | 'NOT_INTERESTED'"),
        volumeId: type('string'),
        'locale?': type('string'),
        'source?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 40'),
        'processingState?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'PROCESSING_STATE_UNDEFINED' | 'COMPLETED_FAILED' | 'COMPLETED_SUCCESS' | 'RUNNING'",
          ).array(),
        ),
        'source?': type('string'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'volumeId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        volumeId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'country?': type('string'),
        'includeNonComicsSeries?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partner?': type('string'),
        'projection?': type("'PROJECTION_UNDEFINED' | 'FULL' | 'LITE'"),
        'source?': type('string'),
        'user_library_consistent_read?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        volumeId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'association?': type(
          "'ASSOCIATION_UNDEFINED' | 'end-of-sample' | 'end-of-volume' | 'related-for-play'",
        ),
        'locale?': type('string'),
        'maxAllowedMaturityRating?': type(
          "'MAX_ALLOWED_MATURITY_RATING_UNDEFINED' | 'MATURE' | 'not-mature'",
        ),
        'source?': type('string'),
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
      type({
        volumeId: type('string'),
        layerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        contentVersion: type('string'),
        'endOffset?': type('string'),
        'endPosition?': type('string'),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'pageToken?': type('string'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'source?': type('string'),
        'startOffset?': type('string'),
        'startPosition?': type('string'),
        'updatedMax?': type('string'),
        'updatedMin?': type('string'),
        'volumeAnnotationsVersion?': type('string'),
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
      type({
        volumeId: type('string'),
        layerId: type('string'),
        annotationId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'locale?': type('string'),
        'source?': type('string'),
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
      type({
        volumeId: type('string'),
        layerId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        contentVersion: type('string'),
        'annotationDataId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'h?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'pageToken?': type('string'),
        'scale?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'source?': type('string'),
        'updatedMax?': type('string'),
        'updatedMin?': type('string'),
        'w?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        volumeId: type('string'),
        layerId: type('string'),
        annotationDataId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        contentVersion: type('string'),
        'allowWebDefinitions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'h?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'locale?': type('string'),
        'scale?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'source?': type('string'),
        'w?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        volumeId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contentVersion?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'pageToken?': type('string'),
        'source?': type('string'),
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
      type({
        volumeId: type('string'),
        summaryId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'contentVersion?': type('string'),
        'source?': type('string'),
      }),
    )
    .output(LayersummarySchema),
}
