import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const postBooksV1CloudloadingAddBook = os
  .route({
    method: 'POST',
    path: '/books/v1/cloudloading/addBook',
    tags: ['cloudloading'],
    description: 'Add a user-upload volume and triggers processing.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      drive_document_id: z.string().exactOptional(),
      mime_type: z.string().exactOptional(),
      name: z.string().exactOptional(),
      upload_client_token: z.string().exactOptional(),
    }),
  )
  .output(BooksCloudloadingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1CloudloadingDeleteBook = os
  .route({
    method: 'POST',
    path: '/books/v1/cloudloading/deleteBook',
    tags: ['cloudloading'],
    description: 'Remove the book and its contents',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      volumeId: z.string(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1CloudloadingUpdateBook = os
  .route({
    method: 'POST',
    path: '/books/v1/cloudloading/updateBook',
    tags: ['cloudloading'],
    description: 'Updates a user-upload volume.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      author: z.string().exactOptional(),
      processingState: z.string().exactOptional(),
      title: z.string().exactOptional(),
      volumeId: z.string().exactOptional(),
    }),
  )
  .output(BooksCloudloadingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1DictionaryListOfflineMetadata = os
  .route({
    method: 'GET',
    path: '/books/v1/dictionary/listOfflineMetadata',
    tags: ['dictionary'],
    description: 'Returns a list of offline dictionary metadata available',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      cpksver: z.string(),
    }),
  )
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1FamilysharingGetFamilyInfo = os
  .route({
    method: 'GET',
    path: '/books/v1/familysharing/getFamilyInfo',
    tags: ['familysharing'],
    description: 'Gets information regarding the family that the user is part of.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(FamilyInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1FamilysharingShare = os
  .route({
    method: 'POST',
    path: '/books/v1/familysharing/share',
    tags: ['familysharing'],
    description:
      "Initiates sharing of the content with the user's family. Empty response indicates success.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      docId: z.string().exactOptional(),
      source: z.string().exactOptional(),
      volumeId: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1FamilysharingUnshare = os
  .route({
    method: 'POST',
    path: '/books/v1/familysharing/unshare',
    tags: ['familysharing'],
    description:
      "Initiates revoking content that has already been shared with the user's family. Empty response indicates success.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      docId: z.string().exactOptional(),
      source: z.string().exactOptional(),
      volumeId: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1MyconfigGetUserSettings = os
  .route({
    method: 'GET',
    path: '/books/v1/myconfig/getUserSettings',
    tags: ['myconfig'],
    description: 'Gets the current settings for the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(UsersettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MyconfigReleaseDownloadAccess = os
  .route({
    method: 'POST',
    path: '/books/v1/myconfig/releaseDownloadAccess',
    tags: ['myconfig'],
    description: 'Release downloaded content access restriction.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      cpksver: z.string(),
      volumeIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      locale: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(DownloadAccessesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MyconfigRequestAccess = os
  .route({
    method: 'POST',
    path: '/books/v1/myconfig/requestAccess',
    tags: ['myconfig'],
    description: 'Request concurrent and download access restrictions.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      cpksver: z.string(),
      nonce: z.string(),
      source: z.string(),
      volumeId: z.string(),
      licenseTypes: z
        .enum(['LICENSE_TYPES_UNDEFINED', 'BOTH', 'CONCURRENT', 'DOWNLOAD'])
        .exactOptional(),
      locale: z.string().exactOptional(),
    }),
  )
  .output(RequestAccessDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MyconfigSyncVolumeLicenses = os
  .route({
    method: 'POST',
    path: '/books/v1/myconfig/syncVolumeLicenses',
    tags: ['myconfig'],
    description: 'Request downloaded content access for specified volumes on the My eBooks shelf.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      cpksver: z.string(),
      nonce: z.string(),
      source: z.string(),
      features: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['FEATURES_UNDEFINED', 'RENTALS'])),
        )
        .exactOptional(),
      includeNonComicsSeries: z.stringbool().exactOptional(),
      locale: z.string().exactOptional(),
      showPreorders: z.stringbool().exactOptional(),
      volumeIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MyconfigUpdateUserSettings = os
  .route({
    method: 'POST',
    path: '/books/v1/myconfig/updateUserSettings',
    tags: ['myconfig'],
    description:
      'Sets the settings for the user. If a sub-object is specified, it will overwrite the existing sub-object stored in the server. Unspecified sub-objects will retain the existing value.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
      notesExport: z
        .object({ folderName: z.string().exactOptional(), isEnabled: z.boolean().exactOptional() })
        .meta({ description: 'User settings in sub-objects, each for different purposes.' })
        .exactOptional(),
      notification: z
        .object({
          matchMyInterests: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
          moreFromAuthors: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
          moreFromSeries: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
          priceDrop: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
          rewardExpirations: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(UsersettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1MylibraryAnnotations = os
  .route({
    method: 'GET',
    path: '/books/v1/mylibrary/annotations',
    tags: ['mylibrary'],
    description: 'Retrieves a list of annotations, possibly filtered.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contentVersion: z.string().exactOptional(),
      layerId: z.string().exactOptional(),
      layerIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(40),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      showDeleted: z.stringbool().exactOptional(),
      source: z.string().exactOptional(),
      updatedMax: z.string().exactOptional(),
      updatedMin: z.string().exactOptional(),
      volumeId: z.string().exactOptional(),
    }),
  )
  .output(AnnotationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MylibraryAnnotations = os
  .route({
    method: 'POST',
    path: '/books/v1/mylibrary/annotations',
    tags: ['mylibrary'],
    description: 'Inserts a new annotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      annotationId: z.string().exactOptional(),
      country: z.string().exactOptional(),
      showOnlySummaryInResponse: z.stringbool().exactOptional(),
      source: z.string().exactOptional(),
      afterSelectedText: z
        .string()
        .meta({
          description:
            'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        })
        .exactOptional(),
      beforeSelectedText: z
        .string()
        .meta({
          description:
            'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        })
        .exactOptional(),
      clientVersionRanges: z
        .object({
          cfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in CFI format for this annotation sent by client.',
          }).exactOptional(),
          contentVersion: z
            .string()
            .meta({ description: 'Content version the client sent in.' })
            .exactOptional(),
          gbImageRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB image format for this annotation sent by client.',
          }).exactOptional(),
          gbTextRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB text format for this annotation sent by client.',
          }).exactOptional(),
          imageCfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in image CFI format for this annotation sent by client.',
          }).exactOptional(),
        })
        .meta({ description: 'Selection ranges sent from the client.' })
        .exactOptional(),
      created: z
        .string()
        .meta({ description: 'Timestamp for the created time of this annotation.' })
        .exactOptional(),
      currentVersionRanges: z
        .object({
          cfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in CFI format for this annotation for version above.',
          }).exactOptional(),
          contentVersion: z
            .string()
            .meta({ description: 'Content version applicable to ranges below.' })
            .exactOptional(),
          gbImageRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB image format for this annotation for version above.',
          }).exactOptional(),
          gbTextRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB text format for this annotation for version above.',
          }).exactOptional(),
          imageCfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in image CFI format for this annotation for version above.',
          }).exactOptional(),
        })
        .meta({ description: 'Selection ranges for the most recent content version.' })
        .exactOptional(),
      data: z
        .string()
        .meta({ description: 'User-created data for this annotation.' })
        .exactOptional(),
      deleted: z
        .boolean()
        .meta({ description: 'Indicates that this annotation is deleted.' })
        .exactOptional(),
      highlightStyle: z
        .string()
        .meta({ description: 'The highlight style for this annotation.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Id of this annotation, in the form of a GUID.' })
        .exactOptional(),
      kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
      layerId: z
        .string()
        .meta({ description: 'The layer this annotation is for.' })
        .exactOptional(),
      layerSummary: z
        .object({
          allowedCharacterCount: z
            .int32()
            .meta({
              description:
                'Maximum allowed characters on this layer, especially for the "copy" layer.',
            })
            .exactOptional(),
          limitType: z
            .string()
            .meta({
              description:
                'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
            })
            .exactOptional(),
          remainingCharacterCount: z
            .int32()
            .meta({
              description:
                'Remaining allowed characters on this layer, especially for the "copy" layer.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      pageIds: z
        .array(z.string())
        .meta({ description: 'Pages that this annotation spans.' })
        .exactOptional(),
      selectedText: z.string().meta({ description: 'Excerpt from the volume.' }).exactOptional(),
      selfLink: z.string().meta({ description: 'URL to this resource.' }).exactOptional(),
      updated: z
        .string()
        .meta({ description: 'Timestamp for the last time this annotation was modified.' })
        .exactOptional(),
      volumeId: z
        .string()
        .meta({ description: 'The volume that this annotation belongs to.' })
        .exactOptional(),
    }),
  )
  .output(AnnotationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MylibraryAnnotationsSummary = os
  .route({
    method: 'POST',
    path: '/books/v1/mylibrary/annotations/summary',
    tags: ['mylibrary'],
    description: 'Gets the summary of specified layers.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      layerIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      volumeId: z.string(),
      source: z.string().exactOptional(),
    }),
  )
  .output(AnnotationsSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBooksV1MylibraryAnnotationsAnnotationId = os
  .route({
    method: 'PUT',
    path: '/books/v1/mylibrary/annotations/{annotationId}',
    tags: ['mylibrary'],
    description: 'Updates an existing annotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      annotationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
      afterSelectedText: z
        .string()
        .meta({
          description:
            'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        })
        .exactOptional(),
      beforeSelectedText: z
        .string()
        .meta({
          description:
            'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        })
        .exactOptional(),
      clientVersionRanges: z
        .object({
          cfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in CFI format for this annotation sent by client.',
          }).exactOptional(),
          contentVersion: z
            .string()
            .meta({ description: 'Content version the client sent in.' })
            .exactOptional(),
          gbImageRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB image format for this annotation sent by client.',
          }).exactOptional(),
          gbTextRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB text format for this annotation sent by client.',
          }).exactOptional(),
          imageCfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in image CFI format for this annotation sent by client.',
          }).exactOptional(),
        })
        .meta({ description: 'Selection ranges sent from the client.' })
        .exactOptional(),
      created: z
        .string()
        .meta({ description: 'Timestamp for the created time of this annotation.' })
        .exactOptional(),
      currentVersionRanges: z
        .object({
          cfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in CFI format for this annotation for version above.',
          }).exactOptional(),
          contentVersion: z
            .string()
            .meta({ description: 'Content version applicable to ranges below.' })
            .exactOptional(),
          gbImageRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB image format for this annotation for version above.',
          }).exactOptional(),
          gbTextRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in GB text format for this annotation for version above.',
          }).exactOptional(),
          imageCfiRange: BooksAnnotationsRangeSchema.meta({
            description: 'Range in image CFI format for this annotation for version above.',
          }).exactOptional(),
        })
        .meta({ description: 'Selection ranges for the most recent content version.' })
        .exactOptional(),
      data: z
        .string()
        .meta({ description: 'User-created data for this annotation.' })
        .exactOptional(),
      deleted: z
        .boolean()
        .meta({ description: 'Indicates that this annotation is deleted.' })
        .exactOptional(),
      highlightStyle: z
        .string()
        .meta({ description: 'The highlight style for this annotation.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Id of this annotation, in the form of a GUID.' })
        .exactOptional(),
      kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
      layerId: z
        .string()
        .meta({ description: 'The layer this annotation is for.' })
        .exactOptional(),
      layerSummary: z
        .object({
          allowedCharacterCount: z
            .int32()
            .meta({
              description:
                'Maximum allowed characters on this layer, especially for the "copy" layer.',
            })
            .exactOptional(),
          limitType: z
            .string()
            .meta({
              description:
                'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
            })
            .exactOptional(),
          remainingCharacterCount: z
            .int32()
            .meta({
              description:
                'Remaining allowed characters on this layer, especially for the "copy" layer.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      pageIds: z
        .array(z.string())
        .meta({ description: 'Pages that this annotation spans.' })
        .exactOptional(),
      selectedText: z.string().meta({ description: 'Excerpt from the volume.' }).exactOptional(),
      selfLink: z.string().meta({ description: 'URL to this resource.' }).exactOptional(),
      updated: z
        .string()
        .meta({ description: 'Timestamp for the last time this annotation was modified.' })
        .exactOptional(),
      volumeId: z
        .string()
        .meta({ description: 'The volume that this annotation belongs to.' })
        .exactOptional(),
    }),
  )
  .output(AnnotationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBooksV1MylibraryAnnotationsAnnotationId = os
  .route({
    method: 'DELETE',
    path: '/books/v1/mylibrary/annotations/{annotationId}',
    tags: ['mylibrary'],
    description: 'Deletes an annotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      annotationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1MylibraryBookshelves = os
  .route({
    method: 'GET',
    path: '/books/v1/mylibrary/bookshelves',
    tags: ['mylibrary'],
    description: 'Retrieves a list of bookshelves belonging to the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(BookshelvesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1MylibraryBookshelvesShelf = os
  .route({
    method: 'GET',
    path: '/books/v1/mylibrary/bookshelves/{shelf}',
    tags: ['mylibrary'],
    description: 'Retrieves metadata for a specific bookshelf belonging to the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(BookshelfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MylibraryBookshelvesShelfAddVolume = os
  .route({
    method: 'POST',
    path: '/books/v1/mylibrary/bookshelves/{shelf}/addVolume',
    tags: ['mylibrary'],
    description: 'Adds a volume to a bookshelf.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      volumeId: z.string(),
      reason: z.enum(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING']).exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MylibraryBookshelvesShelfClearVolumes = os
  .route({
    method: 'POST',
    path: '/books/v1/mylibrary/bookshelves/{shelf}/clearVolumes',
    tags: ['mylibrary'],
    description: 'Clears all volumes from a bookshelf.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MylibraryBookshelvesShelfMoveVolume = os
  .route({
    method: 'POST',
    path: '/books/v1/mylibrary/bookshelves/{shelf}/moveVolume',
    tags: ['mylibrary'],
    description: 'Moves a volume within a bookshelf.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      volumeId: z.string(),
      volumePosition: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      source: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MylibraryBookshelvesShelfRemoveVolume = os
  .route({
    method: 'POST',
    path: '/books/v1/mylibrary/bookshelves/{shelf}/removeVolume',
    tags: ['mylibrary'],
    description: 'Removes a volume from a bookshelf.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      volumeId: z.string(),
      reason: z.enum(['REASON_UNDEFINED', 'ONBOARDING']).exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1MylibraryBookshelvesShelfVolumes = os
  .route({
    method: 'GET',
    path: '/books/v1/mylibrary/bookshelves/{shelf}/volumes',
    tags: ['mylibrary'],
    description: 'Gets volume information for volumes on a bookshelf.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      country: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
      q: z.string().exactOptional(),
      showPreorders: z.stringbool().exactOptional(),
      source: z.string().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1MylibraryReadingpositionsVolumeId = os
  .route({
    method: 'GET',
    path: '/books/v1/mylibrary/readingpositions/{volumeId}',
    tags: ['mylibrary'],
    description: 'Retrieves my reading position information for a volume.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contentVersion: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(ReadingPositionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1MylibraryReadingpositionsVolumeIdSetPosition = os
  .route({
    method: 'POST',
    path: '/books/v1/mylibrary/readingpositions/{volumeId}/setPosition',
    tags: ['mylibrary'],
    description: 'Sets my reading position information for a volume.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      position: z.string(),
      timestamp: z.string(),
      action: z
        .enum([
          'ACTION_UNDEFINED',
          'bookmark',
          'chapter',
          'next-page',
          'prev-page',
          'scroll',
          'search',
        ])
        .exactOptional(),
      contentVersion: z.string().exactOptional(),
      deviceCookie: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1NotificationGet = os
  .route({
    method: 'GET',
    path: '/books/v1/notification/get',
    tags: ['notification'],
    description: 'Returns notification details for a given notification id.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      notification_id: z.string(),
      locale: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1OnboardingListCategories = os
  .route({
    method: 'GET',
    path: '/books/v1/onboarding/listCategories',
    tags: ['onboarding'],
    description: 'List categories for onboarding experience.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      locale: z.string().exactOptional(),
    }),
  )
  .output(CategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1OnboardingListCategoryVolumes = os
  .route({
    method: 'GET',
    path: '/books/v1/onboarding/listCategoryVolumes',
    tags: ['onboarding'],
    description: 'List available volumes under categories for onboarding experience.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      categoryId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      locale: z.string().exactOptional(),
      maxAllowedMaturityRating: z
        .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(Volume2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1PersonalizedstreamGet = os
  .route({
    method: 'GET',
    path: '/books/v1/personalizedstream/get',
    tags: ['personalizedstream'],
    description: 'Returns a stream of personalized book clusters',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      maxAllowedMaturityRating: z
        .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
        .exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(DiscoveryclustersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1PromoofferAccept = os
  .route({
    method: 'POST',
    path: '/books/v1/promooffer/accept',
    tags: ['promooffer'],
    description: 'Accepts the promo offer.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      androidId: z.string().exactOptional(),
      device: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      model: z.string().exactOptional(),
      offerId: z.string().exactOptional(),
      product: z.string().exactOptional(),
      serial: z.string().exactOptional(),
      volumeId: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1PromoofferDismiss = os
  .route({
    method: 'POST',
    path: '/books/v1/promooffer/dismiss',
    tags: ['promooffer'],
    description: 'Marks the promo offer as dismissed.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      androidId: z.string().exactOptional(),
      device: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      model: z.string().exactOptional(),
      offerId: z.string().exactOptional(),
      product: z.string().exactOptional(),
      serial: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1PromoofferGet = os
  .route({
    method: 'GET',
    path: '/books/v1/promooffer/get',
    tags: ['promooffer'],
    description: 'Returns a list of promo offers available to the user',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      androidId: z.string().exactOptional(),
      device: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      model: z.string().exactOptional(),
      product: z.string().exactOptional(),
      serial: z.string().exactOptional(),
    }),
  )
  .output(OffersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1SeriesGet = os
  .route({
    method: 'GET',
    path: '/books/v1/series/get',
    tags: ['series'],
    description: 'Returns Series metadata for the given series ids.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      series_id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(SeriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1SeriesMembershipGet = os
  .route({
    method: 'GET',
    path: '/books/v1/series/membership/get',
    tags: ['series'],
    description: 'Returns Series membership data given the series id.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      series_id: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(SeriesmembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1UsersUserIdBookshelves = os
  .route({
    method: 'GET',
    path: '/books/v1/users/{userId}/bookshelves',
    tags: ['bookshelves'],
    description: 'Retrieves a list of public bookshelves for the specified user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      userId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(BookshelvesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1UsersUserIdBookshelvesShelf = os
  .route({
    method: 'GET',
    path: '/books/v1/users/{userId}/bookshelves/{shelf}',
    tags: ['bookshelves'],
    description: 'Retrieves metadata for a specific bookshelf for the specified user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      userId: z.string(),
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(BookshelfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1UsersUserIdBookshelvesShelfVolumes = os
  .route({
    method: 'GET',
    path: '/books/v1/users/{userId}/bookshelves/{shelf}/volumes',
    tags: ['bookshelves'],
    description: 'Retrieves volumes in a specific bookshelf for the specified user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      userId: z.string(),
      shelf: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      showPreorders: z.stringbool().exactOptional(),
      source: z.string().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1Volumes = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes',
    tags: ['volumes'],
    description: 'Performs a book search.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      q: z.string(),
      download: z.enum(['DOWNLOAD_UNDEFINED', 'EPUB']).exactOptional(),
      filter: z
        .enum(['FILTER_UNDEFINED', 'ebooks', 'free-ebooks', 'full', 'paid-ebooks', 'partial'])
        .exactOptional(),
      langRestrict: z.string().exactOptional(),
      libraryRestrict: z
        .enum(['LIBRARY_RESTRICT_UNDEFINED', 'my-library', 'no-restrict'])
        .exactOptional(),
      maxAllowedMaturityRating: z
        .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(40),
        )
        .exactOptional(),
      orderBy: z.enum(['ORDER_BY_UNDEFINED', 'newest', 'relevance']).exactOptional(),
      partner: z.string().exactOptional(),
      printType: z.enum(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES']).exactOptional(),
      projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
      showPreorders: z.stringbool().exactOptional(),
      source: z.string().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesMybooks = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/mybooks',
    tags: ['volumes'],
    description: 'Return a list of books in My Library.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      acquireMethod: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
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
        )
        .exactOptional(),
      country: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      processingState: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'PROCESSING_STATE_UNDEFINED',
              'COMPLETED_FAILED',
              'COMPLETED_SUCCESS',
              'RUNNING',
            ]),
          ),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesRecommended = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/recommended',
    tags: ['volumes'],
    description: 'Return a list of recommended books for the current user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      maxAllowedMaturityRating: z
        .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
        .exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooksV1VolumesRecommendedRate = os
  .route({
    method: 'POST',
    path: '/books/v1/volumes/recommended/rate',
    tags: ['volumes'],
    description: 'Rate a recommended book for the current user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      rating: z.enum(['RATING_UNDEFINED', 'HAVE_IT', 'NOT_INTERESTED']),
      volumeId: z.string(),
      locale: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(BooksVolumesRecommendedRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesUseruploaded = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/useruploaded',
    tags: ['volumes'],
    description: 'Return a list of books uploaded by the current user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(40),
        )
        .exactOptional(),
      processingState: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'PROCESSING_STATE_UNDEFINED',
              'COMPLETED_FAILED',
              'COMPLETED_SUCCESS',
              'RUNNING',
            ]),
          ),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      volumeId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeId = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}',
    tags: ['volumes'],
    description: 'Gets volume information for a single volume.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      country: z.string().exactOptional(),
      includeNonComicsSeries: z.stringbool().exactOptional(),
      partner: z.string().exactOptional(),
      projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
      source: z.string().exactOptional(),
      user_library_consistent_read: z.stringbool().exactOptional(),
    }),
  )
  .output(VolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeIdAssociated = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}/associated',
    tags: ['volumes'],
    description: 'Return a list of associated books.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      association: z
        .enum(['ASSOCIATION_UNDEFINED', 'end-of-sample', 'end-of-volume', 'related-for-play'])
        .exactOptional(),
      locale: z.string().exactOptional(),
      maxAllowedMaturityRating: z
        .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
        .exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(VolumesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeIdLayersLayerId = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}/layers/{layerId}',
    tags: ['layers'],
    description: 'Gets the volume annotations for a volume and layer.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      layerId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contentVersion: z.string(),
      endOffset: z.string().exactOptional(),
      endPosition: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(200),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      showDeleted: z.stringbool().exactOptional(),
      source: z.string().exactOptional(),
      startOffset: z.string().exactOptional(),
      startPosition: z.string().exactOptional(),
      updatedMax: z.string().exactOptional(),
      updatedMin: z.string().exactOptional(),
      volumeAnnotationsVersion: z.string().exactOptional(),
    }),
  )
  .output(VolumeannotationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}/layers/{layerId}/annotations/{annotationId}',
    tags: ['layers'],
    description: 'Gets the volume annotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      layerId: z.string(),
      annotationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(VolumeannotationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeIdLayersLayerIdData = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}/layers/{layerId}/data',
    tags: ['layers'],
    description: 'Gets the annotation data for a volume and layer.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      layerId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contentVersion: z.string(),
      annotationDataId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      h: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      locale: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(200),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      scale: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      updatedMax: z.string().exactOptional(),
      updatedMin: z.string().exactOptional(),
      w: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AnnotationsdataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}/layers/{layerId}/data/{annotationDataId}',
    tags: ['layers'],
    description: 'Gets the annotation data.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      layerId: z.string(),
      annotationDataId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contentVersion: z.string(),
      allowWebDefinitions: z.stringbool().exactOptional(),
      h: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      locale: z.string().exactOptional(),
      scale: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      w: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DictionaryAnnotationdataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeIdLayersummary = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}/layersummary',
    tags: ['layers'],
    description: 'List the layer summaries for a volume.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contentVersion: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(200),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(LayersummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooksV1VolumesVolumeIdLayersummarySummaryId = os
  .route({
    method: 'GET',
    path: '/books/v1/volumes/{volumeId}/layersummary/{summaryId}',
    tags: ['layers'],
    description: 'Gets the layer summary for a volume.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      volumeId: z.string(),
      summaryId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contentVersion: z.string().exactOptional(),
      source: z.string().exactOptional(),
    }),
  )
  .output(LayersummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
