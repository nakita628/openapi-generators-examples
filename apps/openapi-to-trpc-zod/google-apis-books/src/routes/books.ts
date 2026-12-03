import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const booksRouter = t.router({
  postBooksV1CloudloadingAddBook: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingDeleteBook: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingUpdateBook: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1DictionaryListOfflineMetadata: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cpksver: z.string(),
      }),
    )
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1FamilysharingGetFamilyInfo: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(FamilyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingShare: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        docId: z.string().exactOptional(),
        source: z.string().exactOptional(),
        volumeId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingUnshare: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        docId: z.string().exactOptional(),
        source: z.string().exactOptional(),
        volumeId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MyconfigGetUserSettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(UsersettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigReleaseDownloadAccess: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cpksver: z.string(),
        volumeIds: z.array(z.string()),
        locale: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(DownloadAccessesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigRequestAccess: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigSyncVolumeLicenses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cpksver: z.string(),
        nonce: z.string(),
        source: z.string(),
        features: z.array(z.enum(['FEATURES_UNDEFINED', 'RENTALS'])).exactOptional(),
        includeNonComicsSeries: z.boolean().exactOptional(),
        locale: z.string().exactOptional(),
        showPreorders: z.boolean().exactOptional(),
        volumeIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VolumesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigUpdateUserSettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
        notesExport: z
          .object({
            folderName: z.string().exactOptional(),
            isEnabled: z.boolean().exactOptional(),
          })
          .meta({ description: 'User settings in sub-objects, each for different purposes.' })
          .exactOptional(),
        notification: z
          .object({
            matchMyInterests: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
            moreFromAuthors: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
            moreFromSeries: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
            priceDrop: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
            rewardExpirations: z
              .object({ opted_state: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(UsersettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryAnnotations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contentVersion: z.string().exactOptional(),
        layerId: z.string().exactOptional(),
        layerIds: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(0).max(40).exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
        source: z.string().exactOptional(),
        updatedMax: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
        volumeId: z.string().exactOptional(),
      }),
    )
    .output(AnnotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        annotationId: z.string().exactOptional(),
        country: z.string().exactOptional(),
        showOnlySummaryInResponse: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotationsSummary: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        layerIds: z.array(z.string()),
        volumeId: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(AnnotationsSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBooksV1MylibraryAnnotationsAnnotationId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        annotationId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBooksV1MylibraryAnnotationsAnnotationId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        annotationId: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelves: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(BookshelvesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelf: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        shelf: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(BookshelfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfAddVolume: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        shelf: z.string(),
        volumeId: z.string(),
        reason: z
          .enum(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING'])
          .exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfClearVolumes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        shelf: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfMoveVolume: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        shelf: z.string(),
        volumeId: z.string(),
        volumePosition: z.int(),
        source: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfRemoveVolume: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        shelf: z.string(),
        volumeId: z.string(),
        reason: z.enum(['REASON_UNDEFINED', 'ONBOARDING']).exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelfVolumes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        shelf: z.string(),
        country: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
        q: z.string().exactOptional(),
        showPreorders: z.boolean().exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z.int().min(0).exactOptional(),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryReadingpositionsVolumeId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        contentVersion: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(ReadingPositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryReadingpositionsVolumeIdSetPosition: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1NotificationGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        notification_id: z.string(),
        locale: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategories: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        locale: z.string().exactOptional(),
      }),
    )
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategoryVolumes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        categoryId: z.array(z.string()).exactOptional(),
        locale: z.string().exactOptional(),
        maxAllowedMaturityRating: z
          .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(Volume2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PersonalizedstreamGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferAccept: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferDismiss: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PromoofferGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        series_id: z.array(z.string()),
      }),
    )
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesMembershipGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        series_id: z.string(),
        page_size: z.int().exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(SeriesmembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelves: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(BookshelvesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelf: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        shelf: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(BookshelfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelfVolumes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        shelf: z.string(),
        maxResults: z.int().min(0).exactOptional(),
        showPreorders: z.boolean().exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z.int().min(0).exactOptional(),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1Volumes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
        maxResults: z.int().min(0).max(40).exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNDEFINED', 'newest', 'relevance']).exactOptional(),
        partner: z.string().exactOptional(),
        printType: z.enum(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES']).exactOptional(),
        projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
        showPreorders: z.boolean().exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z.int().min(0).exactOptional(),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesMybooks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acquireMethod: z
          .array(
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
          )
          .exactOptional(),
        country: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(100).exactOptional(),
        processingState: z
          .array(
            z.enum([
              'PROCESSING_STATE_UNDEFINED',
              'COMPLETED_FAILED',
              'COMPLETED_SUCCESS',
              'RUNNING',
            ]),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z.int().min(0).exactOptional(),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesRecommended: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1VolumesRecommendedRate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesUseruploaded: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(40).exactOptional(),
        processingState: z
          .array(
            z.enum([
              'PROCESSING_STATE_UNDEFINED',
              'COMPLETED_FAILED',
              'COMPLETED_SUCCESS',
              'RUNNING',
            ]),
          )
          .exactOptional(),
        source: z.string().exactOptional(),
        startIndex: z.int().min(0).exactOptional(),
        volumeId: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VolumesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        country: z.string().exactOptional(),
        includeNonComicsSeries: z.boolean().exactOptional(),
        partner: z.string().exactOptional(),
        projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
        source: z.string().exactOptional(),
        user_library_consistent_read: z.boolean().exactOptional(),
      }),
    )
    .output(VolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdAssociated: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        layerId: z.string(),
        contentVersion: z.string(),
        endOffset: z.string().exactOptional(),
        endPosition: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(200).exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
        source: z.string().exactOptional(),
        startOffset: z.string().exactOptional(),
        startPosition: z.string().exactOptional(),
        updatedMax: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
        volumeAnnotationsVersion: z.string().exactOptional(),
      }),
    )
    .output(VolumeannotationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        layerId: z.string(),
        annotationId: z.string(),
        locale: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(VolumeannotationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdData: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        layerId: z.string(),
        contentVersion: z.string(),
        annotationDataId: z.array(z.string()).exactOptional(),
        h: z.int().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(200).exactOptional(),
        pageToken: z.string().exactOptional(),
        scale: z.int().min(0).exactOptional(),
        source: z.string().exactOptional(),
        updatedMax: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
        w: z.int().exactOptional(),
      }),
    )
    .output(AnnotationsdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        layerId: z.string(),
        annotationDataId: z.string(),
        contentVersion: z.string(),
        allowWebDefinitions: z.boolean().exactOptional(),
        h: z.int().exactOptional(),
        locale: z.string().exactOptional(),
        scale: z.int().min(0).exactOptional(),
        source: z.string().exactOptional(),
        w: z.int().exactOptional(),
      }),
    )
    .output(DictionaryAnnotationdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummary: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        contentVersion: z.string().exactOptional(),
        maxResults: z.int().min(0).max(200).exactOptional(),
        pageToken: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(LayersummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummarySummaryId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        volumeId: z.string(),
        summaryId: z.string(),
        contentVersion: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(LayersummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
