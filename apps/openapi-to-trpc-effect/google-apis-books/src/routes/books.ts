import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          drive_document_id: Schema.optionalKey(Schema.String),
          mime_type: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          upload_client_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BooksCloudloadingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingDeleteBook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1CloudloadingUpdateBook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          processingState: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          volumeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BooksCloudloadingResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1DictionaryListOfflineMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cpksver: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1FamilysharingGetFamilyInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FamilyInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          docId: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          volumeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1FamilysharingUnshare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          docId: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          volumeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MyconfigGetUserSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigReleaseDownloadAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cpksver: Schema.String,
          volumeIds: Schema.Array(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DownloadAccessesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigRequestAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cpksver: Schema.String,
          nonce: Schema.String,
          source: Schema.String,
          volumeId: Schema.String,
          licenseTypes: Schema.optionalKey(
            Schema.Literals(['LICENSE_TYPES_UNDEFINED', 'BOTH', 'CONCURRENT', 'DOWNLOAD']),
          ),
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestAccessDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigSyncVolumeLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cpksver: Schema.String,
          nonce: Schema.String,
          source: Schema.String,
          features: Schema.optionalKey(
            Schema.Array(Schema.Literals(['FEATURES_UNDEFINED', 'RENTALS'])),
          ),
          includeNonComicsSeries: Schema.optionalKey(Schema.Boolean),
          locale: Schema.optionalKey(Schema.String),
          showPreorders: Schema.optionalKey(Schema.Boolean),
          volumeIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MyconfigUpdateUserSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
          notesExport: Schema.optionalKey(
            Schema.Struct({
              folderName: Schema.optionalKey(Schema.String),
              isEnabled: Schema.optionalKey(Schema.Boolean),
            }).annotate({
              description: 'User settings in sub-objects, each for different purposes.',
            }),
          ),
          notification: Schema.optionalKey(
            Schema.Struct({
              matchMyInterests: Schema.optionalKey(
                Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
              ),
              moreFromAuthors: Schema.optionalKey(
                Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
              ),
              moreFromSeries: Schema.optionalKey(
                Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
              ),
              priceDrop: Schema.optionalKey(
                Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
              ),
              rewardExpirations: Schema.optionalKey(
                Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          contentVersion: Schema.optionalKey(Schema.String),
          layerId: Schema.optionalKey(Schema.String),
          layerIds: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(40),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(Schema.String),
          updatedMax: Schema.optionalKey(Schema.String),
          updatedMin: Schema.optionalKey(Schema.String),
          volumeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          annotationId: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          showOnlySummaryInResponse: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(Schema.String),
          afterSelectedText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            }),
          ),
          beforeSelectedText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            }),
          ),
          clientVersionRanges: Schema.optionalKey(
            Schema.Struct({
              cfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in CFI format for this annotation sent by client.',
                }),
              ),
              contentVersion: Schema.optionalKey(
                Schema.String.annotate({ description: 'Content version the client sent in.' }),
              ),
              gbImageRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB image format for this annotation sent by client.',
                }),
              ),
              gbTextRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB text format for this annotation sent by client.',
                }),
              ),
              imageCfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in image CFI format for this annotation sent by client.',
                }),
              ),
            }).annotate({ description: 'Selection ranges sent from the client.' }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp for the created time of this annotation.',
            }),
          ),
          currentVersionRanges: Schema.optionalKey(
            Schema.Struct({
              cfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in CFI format for this annotation for version above.',
                }),
              ),
              contentVersion: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Content version applicable to ranges below.',
                }),
              ),
              gbImageRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB image format for this annotation for version above.',
                }),
              ),
              gbTextRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB text format for this annotation for version above.',
                }),
              ),
              imageCfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in image CFI format for this annotation for version above.',
                }),
              ),
            }).annotate({ description: 'Selection ranges for the most recent content version.' }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-created data for this annotation.' }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates that this annotation is deleted.' }),
          ),
          highlightStyle: Schema.optionalKey(
            Schema.String.annotate({ description: 'The highlight style for this annotation.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of this annotation, in the form of a GUID.',
            }),
          ),
          kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
          layerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The layer this annotation is for.' }),
          ),
          layerSummary: Schema.optionalKey(
            Schema.Struct({
              allowedCharacterCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Maximum allowed characters on this layer, especially for the "copy" layer.',
                }),
              ),
              limitType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
                }),
              ),
              remainingCharacterCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Remaining allowed characters on this layer, especially for the "copy" layer.',
                }),
              ),
            }),
          ),
          pageIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Pages that this annotation spans.',
            }),
          ),
          selectedText: Schema.optionalKey(
            Schema.String.annotate({ description: 'Excerpt from the volume.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to this resource.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp for the last time this annotation was modified.',
            }),
          ),
          volumeId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The volume that this annotation belongs to.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryAnnotationsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          layerIds: Schema.Array(Schema.String),
          volumeId: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationsSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBooksV1MylibraryAnnotationsAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          annotationId: Schema.String,
          source: Schema.optionalKey(Schema.String),
          afterSelectedText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            }),
          ),
          beforeSelectedText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
            }),
          ),
          clientVersionRanges: Schema.optionalKey(
            Schema.Struct({
              cfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in CFI format for this annotation sent by client.',
                }),
              ),
              contentVersion: Schema.optionalKey(
                Schema.String.annotate({ description: 'Content version the client sent in.' }),
              ),
              gbImageRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB image format for this annotation sent by client.',
                }),
              ),
              gbTextRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB text format for this annotation sent by client.',
                }),
              ),
              imageCfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in image CFI format for this annotation sent by client.',
                }),
              ),
            }).annotate({ description: 'Selection ranges sent from the client.' }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp for the created time of this annotation.',
            }),
          ),
          currentVersionRanges: Schema.optionalKey(
            Schema.Struct({
              cfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in CFI format for this annotation for version above.',
                }),
              ),
              contentVersion: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Content version applicable to ranges below.',
                }),
              ),
              gbImageRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB image format for this annotation for version above.',
                }),
              ),
              gbTextRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in GB text format for this annotation for version above.',
                }),
              ),
              imageCfiRange: Schema.optionalKey(
                BooksAnnotationsRangeSchema.annotate({
                  description: 'Range in image CFI format for this annotation for version above.',
                }),
              ),
            }).annotate({ description: 'Selection ranges for the most recent content version.' }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-created data for this annotation.' }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates that this annotation is deleted.' }),
          ),
          highlightStyle: Schema.optionalKey(
            Schema.String.annotate({ description: 'The highlight style for this annotation.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of this annotation, in the form of a GUID.',
            }),
          ),
          kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
          layerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The layer this annotation is for.' }),
          ),
          layerSummary: Schema.optionalKey(
            Schema.Struct({
              allowedCharacterCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Maximum allowed characters on this layer, especially for the "copy" layer.',
                }),
              ),
              limitType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
                }),
              ),
              remainingCharacterCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Remaining allowed characters on this layer, especially for the "copy" layer.',
                }),
              ),
            }),
          ),
          pageIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Pages that this annotation spans.',
            }),
          ),
          selectedText: Schema.optionalKey(
            Schema.String.annotate({ description: 'Excerpt from the volume.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to this resource.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp for the last time this annotation was modified.',
            }),
          ),
          volumeId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The volume that this annotation belongs to.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBooksV1MylibraryAnnotationsAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          annotationId: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelves: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookshelvesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          shelf: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookshelfSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfAddVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          shelf: Schema.String,
          volumeId: Schema.String,
          reason: Schema.optionalKey(
            Schema.Literals(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING']),
          ),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfClearVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          shelf: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfMoveVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          shelf: Schema.String,
          volumeId: Schema.String,
          volumePosition: Schema.Number.check(Schema.isInt()),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryBookshelvesShelfRemoveVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          shelf: Schema.String,
          volumeId: Schema.String,
          reason: Schema.optionalKey(Schema.Literals(['REASON_UNDEFINED', 'ONBOARDING'])),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryBookshelvesShelfVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          shelf: Schema.String,
          country: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          projection: Schema.optionalKey(Schema.Literals(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
          q: Schema.optionalKey(Schema.String),
          showPreorders: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(Schema.String),
          startIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1MylibraryReadingpositionsVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          contentVersion: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReadingPositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1MylibraryReadingpositionsVolumeIdSetPosition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          position: Schema.String,
          timestamp: Schema.String,
          action: Schema.optionalKey(
            Schema.Literals([
              'ACTION_UNDEFINED',
              'bookmark',
              'chapter',
              'next-page',
              'prev-page',
              'scroll',
              'search',
            ]),
          ),
          contentVersion: Schema.optionalKey(Schema.String),
          deviceCookie: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1NotificationGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          notification_id: Schema.String,
          locale: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1OnboardingListCategoryVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.Array(Schema.String)),
          locale: Schema.optionalKey(Schema.String),
          maxAllowedMaturityRating: Schema.optionalKey(
            Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Volume2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PersonalizedstreamGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          maxAllowedMaturityRating: Schema.optionalKey(
            Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
          ),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiscoveryclustersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          androidId: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          offerId: Schema.optionalKey(Schema.String),
          product: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          volumeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1PromoofferDismiss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          androidId: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          offerId: Schema.optionalKey(Schema.String),
          product: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1PromoofferGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          androidId: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          product: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OffersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          series_id: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1SeriesMembershipGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          series_id: Schema.String,
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesmembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelves: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookshelvesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          shelf: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookshelfSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1UsersUserIdBookshelvesShelfVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          shelf: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          showPreorders: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(Schema.String),
          startIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1Volumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          q: Schema.String,
          download: Schema.optionalKey(Schema.Literals(['DOWNLOAD_UNDEFINED', 'EPUB'])),
          filter: Schema.optionalKey(
            Schema.Literals([
              'FILTER_UNDEFINED',
              'ebooks',
              'free-ebooks',
              'full',
              'paid-ebooks',
              'partial',
            ]),
          ),
          langRestrict: Schema.optionalKey(Schema.String),
          libraryRestrict: Schema.optionalKey(
            Schema.Literals(['LIBRARY_RESTRICT_UNDEFINED', 'my-library', 'no-restrict']),
          ),
          maxAllowedMaturityRating: Schema.optionalKey(
            Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(40),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals(['ORDER_BY_UNDEFINED', 'newest', 'relevance']),
          ),
          partner: Schema.optionalKey(Schema.String),
          printType: Schema.optionalKey(
            Schema.Literals(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES']),
          ),
          projection: Schema.optionalKey(Schema.Literals(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
          showPreorders: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(Schema.String),
          startIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesMybooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          acquireMethod: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          country: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          processingState: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          ),
          source: Schema.optionalKey(Schema.String),
          startIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesRecommended: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          maxAllowedMaturityRating: Schema.optionalKey(
            Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
          ),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBooksV1VolumesRecommendedRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          rating: Schema.Literals(['RATING_UNDEFINED', 'HAVE_IT', 'NOT_INTERESTED']),
          volumeId: Schema.String,
          locale: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BooksVolumesRecommendedRateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesUseruploaded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(40),
            ),
          ),
          processingState: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          ),
          source: Schema.optionalKey(Schema.String),
          startIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          volumeId: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          country: Schema.optionalKey(Schema.String),
          includeNonComicsSeries: Schema.optionalKey(Schema.Boolean),
          partner: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
          source: Schema.optionalKey(Schema.String),
          user_library_consistent_read: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdAssociated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          association: Schema.optionalKey(
            Schema.Literals([
              'ASSOCIATION_UNDEFINED',
              'end-of-sample',
              'end-of-volume',
              'related-for-play',
            ]),
          ),
          locale: Schema.optionalKey(Schema.String),
          maxAllowedMaturityRating: Schema.optionalKey(
            Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
          ),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          layerId: Schema.String,
          contentVersion: Schema.String,
          endOffset: Schema.optionalKey(Schema.String),
          endPosition: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(200),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(Schema.String),
          startOffset: Schema.optionalKey(Schema.String),
          startPosition: Schema.optionalKey(Schema.String),
          updatedMax: Schema.optionalKey(Schema.String),
          updatedMin: Schema.optionalKey(Schema.String),
          volumeAnnotationsVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeannotationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          layerId: Schema.String,
          annotationId: Schema.String,
          locale: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeannotationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          layerId: Schema.String,
          contentVersion: Schema.String,
          annotationDataId: Schema.optionalKey(Schema.Array(Schema.String)),
          h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          locale: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(200),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          scale: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          source: Schema.optionalKey(Schema.String),
          updatedMax: Schema.optionalKey(Schema.String),
          updatedMin: Schema.optionalKey(Schema.String),
          w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationsdataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          layerId: Schema.String,
          annotationDataId: Schema.String,
          contentVersion: Schema.String,
          allowWebDefinitions: Schema.optionalKey(Schema.Boolean),
          h: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          locale: Schema.optionalKey(Schema.String),
          scale: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          source: Schema.optionalKey(Schema.String),
          w: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DictionaryAnnotationdataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          contentVersion: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(200),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LayersummariesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksV1VolumesVolumeIdLayersummarySummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          volumeId: Schema.String,
          summaryId: Schema.String,
          contentVersion: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LayersummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
